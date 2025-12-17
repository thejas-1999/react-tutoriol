const ResContainer = ({ resList }) => {
  return (
    <div className="res-card">
      <div className="image-container">
        <img className="food-img" src={resList.thumbnail} alt="" />
      </div>
      <h2>{resList.title}</h2>
      <h3>{resList.tags.join(",")}</h3>
      <h3>{resList.rating} Rating</h3>
      <h4>{resList.price}</h4>
      <h4>{resList.shippingInformation}</h4>
    </div>
  );
};
export default ResContainer;
