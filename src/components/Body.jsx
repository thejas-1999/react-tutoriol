import { useEffect, useState } from "react";
import ResContainer from "./ResContainer";
import Shimmer from "./Shimmer";

const Body = () => {
  const [reslist, setReslist] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      `https://www.swiggy.com/dapi/restaurants/list/v5?offset=0&is-seo-homepage-enabled=true&lat=11.178783&lng=75.8074&carousel=true&third_party_vendor=1`
    );

    const json = await data.json();

    setReslist(
      json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
    setFiltered(
      json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
  };

  return reslist.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body-container">
      <div className="top-res">
        <div className="search-box">
          <input
            type="text"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          />
          <button
            onClick={() => {
              const filtered = reslist.filter((res) =>
                res.info.name.toLowerCase().includes(searchText.toLowerCase())
              );
              setFiltered(filtered);
            }}
          >
            Search
          </button>
        </div>
        <button
          onClick={() => {
            const filteredList = reslist.filter(
              (res) => res.info.avgRating > 4.5
            );

            setFiltered(filteredList);
          }}
        >
          Top Rated Restaurents
        </button>
      </div>
      <div className="res-container">
        {filtered.map((resData) => (
          <ResContainer resList={resData} key={resData.info.id} />
        ))}
      </div>
    </div>
  );
};

export default Body;
