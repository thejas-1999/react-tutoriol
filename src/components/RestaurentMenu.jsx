import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";

const RestaurentMenu = () => {
  const [restInfo, setRestInfo] = useState(null);
  useEffect(() => {
    fetchMenu();
  }, []);

  const { productId } = useParams();

  const fetchMenu = async () => {
    const data = await fetch("https://dummyjson.com/products/" + productId);
    const json = await data.json();
    console.log(json);
    setRestInfo(json);
  };

  if (restInfo === null) return <Shimmer />;

  return (
    <div className="rest-menu">
      <h1>{restInfo.title}</h1>
      <h3>{restInfo.brand}</h3>
      <h4>{restInfo.price}$</h4>
      <p>{restInfo.description}</p>
      <h1>Reviews</h1>
      <ul>
        {restInfo?.reviews.map((review, index) => (
          <li key={index}>{review.comment}</li>
        ))}
      </ul>
    </div>
  );
};

export default RestaurentMenu;
