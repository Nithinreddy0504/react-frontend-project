import React, { useContext } from "react";
import { useLocation } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../../components/FoodItem/FoodItem";
import "./Search.css";

const Search = () => {
  const { food_list } = useContext(StoreContext);
  const location = useLocation();

  // Get search query from URL (?query=Pizza)
  const params = new URLSearchParams(location.search);
  const query = params.get("query")?.toLowerCase() || "";

  // Filter products by name
  const filteredFoods = food_list.filter((item) =>
    item.name.toLowerCase().includes(query)
  );

  return (
    <div className="search-results">
      <h2>
        Search Results for: <span>{query}</span>
      </h2>

      <div className="search-results-list">
        {filteredFoods.length > 0 ? (
          filteredFoods.map((item, index) => (
            <FoodItem
              key={index}
              id={item._id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
            />
          ))
        ) : (
          <p className="no-results">No products found</p>
        )}
      </div>
    </div>
  );
};

export default Search;
