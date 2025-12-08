import restaurentList from "../utils/mockData";
import { useState } from "react";
import ResContainer from "./ResContainer";

const Body = () => {
  const [reslist, setReslist] = useState(restaurentList);

  return (
    <div className="body-container">
      <div className="top-res">
        <button
          onClick={() => {
            const filteredList = reslist.filter(
              (res) => res.info.avgRating > 4.5
            );

            setReslist(filteredList);
          }}
        >
          Top Rated Restaurents
        </button>
      </div>
      <div className="res-container">
        {reslist.map((resData) => (
          <ResContainer resList={resData} key={resData.info.id} />
        ))}
      </div>
    </div>
  );
};

export default Body;
