<<<<<<< HEAD
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing/Landing";
import Auth from "./pages/Auth/Auth";
import Payment from "./pages/Payment/Payment";
import Orders from "./pages/Orders/Orders";
import Cart from "./pages/Cart/Cart";
import Results from "./pages/Results/Results";
import ProductDetail from "./pages/ProductDetail/ProductDetail";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import ProtectRoute from "./Components/ProtectedRoute/ProtectedRoute";

const stripePromise = loadStripe(
  "pk_test_51SBQKEFmGJBKU2O1MTsa6hPqgJ5nHgf5IUk3rooEGsZWR2Tn2q5znJ4fkStSIOiKJVxiwphnCfV5cYr7N8sQw5xs00aQul2f18"
);
function Routing() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />
        <Route
          path="/checkout"
          element={
            <ProtectRoute msg={"you must login to pay"} redirect={"/checkout"}>
              <Elements stripe={stripePromise}>
                <Payment />
              </Elements>
            </ProtectRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectRoute
              msg={"you must login to access your order"}
              redirect={"/orders"}
            >
              <Orders />
            </ProtectRoute>
          }
        />

        <Route path="/category/:categoryName" element={<Results />} />
        <Route path="/products/:productId" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </Router>
=======
import { Routes, Route } from "react-router-dom";
import LayOut from "./Componenets/LayOut/LayOut";
import Landing from "./Pages/Landing/Landing";
import Signup from "./Pages/Auth/Signup";
import Payment from "./Pages/Payment/Payment";
import Orders from "./Pages/Orders/Orders";
import Cart from "./Pages/Cart/Cart";
import Results from "./Pages/Results/Results";
import ProductDetails from "./Pages/ProductDetail/ProductDetail";

function Routing() {
  return (
    <Routes>
      {/* All routes share LayOut (Header + children) */}
      <Route element={<LayOut />}>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Signup />} />
        <Route path="/payments" element={<Payment />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/cart" element={<Cart />} />

        {/* Category page */}
        <Route path="/category/:categoryName" element={<Results />} />

        {/* Product details page */}
        <Route path="/products/:id" element={<ProductDetails />} />
      </Route>
    </Routes>
>>>>>>> b6c48a7cbe4b68e867afe123d393e75568feb8ac
  );
}

export default Routing;
