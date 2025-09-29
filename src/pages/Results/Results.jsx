
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import classes from "./Results.module.css";
import ProductCard from "../../Componenets/Products/ProductCard";
import { productUrl } from "../../Api/endPoints";

function Results() {
  const [results, setResults] = useState([]);
  const { categoryName } = useParams();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios
      .get(`${productUrl}/products/category/${categoryName}`)
      .then((res) => {
        setResults(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [categoryName]);

  if (loading) return <p style={{ padding: "30px" }}>Loading products...</p>;
  if (!results.length)
    return <p style={{ padding: "30px" }}>No products found.</p>;

  return (
    <section style={{ padding: "30px" }}>
      <h1>Results</h1>
      <p>Category / {categoryName}</p>
      <hr />
      <div className={classes.products_container}>
        {results.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default Results;
