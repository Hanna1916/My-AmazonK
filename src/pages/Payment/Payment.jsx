import React, { useContext, useState } from "react";
import classes from "./Payment.module.css";
import LayOut from "../../Components/LayOut/LayOut";
import { DataContext } from "../../Components/DataProvider/DataProvider";
import ProductCard from "../../Components/Product/ProductCard";
import { useElements, useStripe, CardElement } from "@stripe/react-stripe-js";
import CurrencyFormat from "../../Components/CurrencyFormat/CurrencyFormat";
import { axiosInstance } from "../../Api/Axios.js";
import { Type } from "../../Utility/action.type";
import { db } from "../../Utility/Firebase";
import { useNavigate } from "react-router-dom";

function Payment() {
  const [{ user, basket }, dispatch] = useContext(DataContext);
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const [cardError, setCardError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  // Total items and amount
  const totalItems = basket?.reduce((sum, item) => sum + (item.amount || 1), 0);
  const totalAmount = basket?.reduce(
    (sum, item) => sum + item.price * (item.amount || 1),
    0
  );

  const handleChange = (e) => {
    setCardError(e?.error?.message || "");
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setCardError(null);

    try {
      // 1️⃣ Request clientSecret from Firebase Function
      const response = await axiosInstance.post(
        `/payment/create?total=${totalAmount * 100}`
      );
      // amount in cents
      const clientSecret = response.data?.clientSecret;

      if (!clientSecret)
        throw new Error("Unable to get payment client secret.");

      // 2️⃣ Confirm card payment with Stripe
      const { error: stripeError, paymentIntent } =
        await stripe.confirmCardPayment(clientSecret, {
          payment_method: { card: elements.getElement(CardElement) },
        });

      if (stripeError) {
        setCardError(stripeError.message);
        setProcessing(false);
        return;
      }

      if (paymentIntent?.status === "succeeded") {
        setSuccess(true);

        // 3️⃣ Save order to Firestore
        await db
          .collection("users")
          .doc(user.uid)
          .collection("orders")
          .doc(paymentIntent.id)
          .set({
            basket: basket,
            amount: paymentIntent.amount,
            created: paymentIntent.created,
          });

        // 4️⃣ Clear basket
        dispatch({ type: Type.EMPTY_BASKET });

        // 5️⃣ Navigate to orders page
        navigate("/orders", { state: { msg: "You have placed a new order" } });
      }
    } catch (error) {
      console.error(error);
      setCardError(error.message || "Something went wrong with payment.");
    }

    setProcessing(false);
  };

  return (
    <LayOut>
      {/* Header */}
      <div className={classes.payment_header}>
        Checkout ({totalItems}) items
      </div>

      {/* Payment Section */}
      <section className={classes.payment}>
        {/* Delivery Address */}
        <div className={classes.flex}>
          <h3>Delivery Address</h3>
          <div>
            <div>{user?.email}</div>
            <div>123 React Lane</div>
            <div>Frederick, MD 21701</div>
          </div>
        </div>
        <hr />

        {/* Review Items */}
        <div className={classes.flex}>
          <h3>Review items and delivery</h3>
          <div>
            {basket?.map((item) => (
              <ProductCard key={item.id} product={item} flex={true} />
            ))}
          </div>
        </div>
        <hr />

        {/* Payment Method */}
        <div className={classes.flex}>
          <h3>Payment Method</h3>
          <div className={classes.payment_card_container}>
            <div className={classes.payment_details}>
              <form onSubmit={handlePayment}>
                {cardError && (
                  <small style={{ color: "red" }}>{cardError}</small>
                )}
                <CardElement onChange={handleChange} />
                <div className={classes.payment_price}>
                  <div>
                    <p>Order Total:</p> <CurrencyFormat amount={totalAmount} />
                  </div>
                  <button type="submit" disabled={processing || success}>
                    {processing
                      ? "Processing..."
                      : success
                      ? "Paid"
                      : "Pay Now"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </LayOut>
  );
}

export default Payment;
