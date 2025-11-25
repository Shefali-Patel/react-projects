"use client";
import RestaurantCard from "./RestaurantCards";
import { resList } from "../utils/mockData";
import { useEffect, useState } from "react";
import Shimmer from "./shimmer";
const Body = () => {
  const [restrauntList, setRestaurantList] = useState(resList);
  const [searchText, setSearchText] = useState("");
  const [originalList, setOriginalList] = useState(resList);
  const fetchData = async () => {
    const api = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9715987&lng=77.594566&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );
    const json = await api.json();
    console.log(json);
    setOriginalList(
      json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
    setRestaurantList(
      json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
  };
  useEffect(() => {
    fetchData();
  }, []);

  return restrauntList?.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter" style={{ display: "flex", gap: "10px" }}>
        <div className="search">
          <input
            type="text"
            className="search-box"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              console.log("onchange", searchText);
            }}
          />
          <button
            onClick={() => {
              const searchList = originalList.filter((res) => {
                const data = res.info.name
                  .toLowerCase()
                  .includes(searchText.toLowerCase());
                return data;
              });
              setRestaurantList(searchList);
            }}
          >
            Search
          </button>
        </div>
        <button
          className="filter-btn"
          onClick={() => {
            let filterList = originalList.filter(
              (res) => res.info.avgRating >= 4.4
            );
            setRestaurantList(filterList);
            console.log(filterList);
          }}
        >
          Top Rated Restaurants
        </button>
        {/* <button className="clear" onClick={() => setRestaurantList(newData?newData:resList)}>
          Clear
        </button> */}
      </div>
      <div className="res-container">
        {restrauntList.map((restaurant) => (
          <RestaurantCard
            key={restaurant?.info?.id}
            resData={restaurant?.info}
          />
        ))}
      </div>
    </div>
  );
};

export default Body;
