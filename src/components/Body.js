import RestaurantCard from "./RestaurantCard.js";
import data from "../utils/mockData.js";
import { useState } from "react";

const Body = () => {
    const [filteredListOfRestaurants, setFilteredListOfRestaurants] = useState(data);
    const tset = useState("");
    console.log(tset);

    return (
        <div className="body">
            <div className="search">
                <input type="text" placeholder="Search for a restaurant, cuisine or a dish" />
                <button>Search</button>
                                <button className="top-rated-btn" onClick={() => {
                                    const topRatedRestaurants = filteredListOfRestaurants.filter(
                                        (res)=> res.info.avgRatingString > 4.5
                                    );
                                    setFilteredListOfRestaurants(topRatedRestaurants);
                                    console.log(topRatedRestaurants);
                                }}>Top Rated Restaurants</button>


            </div>
            <div className="res-container">

                {
                    filteredListOfRestaurants.map((restaurant) => (
                        <RestaurantCard key={restaurant.info.id} resData={restaurant} />
                    )
                    )
                }


            </div>
        </div>
    )
}

export default Body;