import { IMG_CDN } from "../utils/constants";

const ResContainer = ({ resList }) => {
  return (
    <div className="res-card">
      <div className="image-container">
        <img
          className="food-img"
          src={IMG_CDN + resList.info.cloudinaryImageId}
          alt=""
        />
      </div>
      <h2>{resList.info.name}</h2>
      <h3>{resList.info.cuisines.join(",")}</h3>
      <h3>{resList.info.avgRating} Rating</h3>
      <h4>{resList.info.costForTwo}</h4>
      <h4>{resList.info.sla.slaString}</h4>
    </div>
  );
};
export default ResContainer;
