const RestaurantCard = (props) => {
  const { resData } = props;
  const { name, cuisines, avgRating, sla, cloudinaryImageId } = resData || {};
  return (
    <div className="res-card">
      <img
        className="res-logo"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" +
          cloudinaryImageId
        }
        alt="res-logo"
      />
      <div>{name}</div>
      <div>
        <div>{avgRating} stars</div>
        <div>{sla.deliveryTime} mins</div>
      </div>
      <div>{cuisines}</div>
    </div>
  );
};
export default RestaurantCard;
