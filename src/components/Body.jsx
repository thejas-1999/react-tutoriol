import { useEffect, useState } from "react";
import ResContainer from "./ResContainer";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";

const Body = () => {
  const [reslist, setReslist] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      `https://dummyjson.com/products
`
    );

    const json = await data.json();

    setReslist(json.products);
    setFiltered(json.products);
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
              const filtered = reslist.filter((product) =>
                product.title.toLowerCase().includes(searchText.toLowerCase())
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
              (product) => product.rating > 4.5
            );

            setFiltered(filteredList);
          }}
        >
          Top Rated Produts
        </button>
      </div>
      <div className="res-container">
        {filtered.map((resData) => (
          <Link key={resData.id} to={`/products/${resData.id}`}>
            <ResContainer resList={resData} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
