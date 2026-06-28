
import { CDN_URL } from "../utils/constant.js";
const RestaurantCard = (resData) => {
    console.log(resData)
    return (
        <div className="res-card">
            <img className="res-logo" src={CDN_URL + resData.resData.info.cloudinaryImageId} />
            <h3 className="res-name">{resData.resData.info.name}</h3>
            <h4>{resData.resData.info.cuisines.join(", ")}</h4>
            <h4>{resData.resData.info.avgRatingString}</h4>
            <h4>{resData.resData.info.deliveryTime}    </h4>
            <h4>{resData.resData.info.areaName}    </h4>

        </div>
    )
}

export default RestaurantCard;