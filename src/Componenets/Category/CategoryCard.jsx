import "./CategoryCard.css";
import { Link } from "react-router-dom";
const CategoryCard = ({ title, imgLink, link }) => {
  return (
    
    <div className="category-card">
      <h2 className="card-title">{title}</h2>
      <img className="card-image" src={imgLink} alt={title} />
      <Link to={link} className="shop-now-btn">
        Shop Now
      </Link>
    </div>
    
  );
};

export default CategoryCard;
