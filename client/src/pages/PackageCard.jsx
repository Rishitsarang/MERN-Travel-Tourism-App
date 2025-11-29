import { Rating } from "@mui/material";
import React from "react";
import { FaClock } from "react-icons/fa";
import { Link } from "react-router-dom";

const PackageCard = ({ packageData }) => {
  // Handle backend images
  const imageUrl = packageData.packageImages?.[0]
    ? packageData.packageImages[0].startsWith("http")
      ? packageData.packageImages[0]
      : `http://localhost:8000/uploads/packageImages/${packageData.packageImages[0]}`
    : "/default-image.jpg"; // fallback if no image

  return (
    <Link to={`/package/${packageData._id}`} className="w-full">
      <div className="w-full bg-white border flex flex-col items-center p-3 rounded shadow-md overflow-hidden mt-4">
        <div className="w-full h-[220px] sm:h-[250px] md:h-[300px] overflow-hidden rounded border mb-3">
          <img
            className="w-full h-full object-cover hover:scale-110 transition-all duration-300"
            src={imageUrl}
            alt="Package Image"
          />
        </div>
        <div className="w-full flex flex-col my-2 items-start">
          <p className="font-semibold text-lg capitalize truncate w-full">
            {packageData.packageName}
          </p>
          <p className="text-green-700 text-lg capitalize">
            {packageData.packageDestination}
          </p>
          {(+packageData.packageDays > 0 || +packageData.packageNights > 0) && (
            <p className="flex text-lg items-center gap-2">
              <FaClock />
              {+packageData.packageDays > 0 &&
                (+packageData.packageDays > 1
                  ? packageData.packageDays + " Days"
                  : packageData.packageDays + " Day")}
              {+packageData.packageDays > 0 &&
                +packageData.packageNights > 0 &&
                " - "}
              {+packageData.packageNights > 0 &&
                (+packageData.packageNights > 1
                  ? packageData.packageNights + " Nights"
                  : packageData.packageNights + " Night")}
            </p>
          )}
          {/* price & rating */}
          <div className="flex justify-between w-full mt-2 items-center">
            {packageData.packageTotalRatings > 0 && (
              <p className="flex items-center text-lg gap-1">
                <Rating
                  value={packageData.packageRating}
                  size="small"
                  readOnly
                  precision={0.1}
                />
                ({packageData.packageTotalRatings})
              </p>
            )}
            {packageData.packageOffer && packageData.packageDiscountPrice ? (
              <p className="flex gap-1 text-lg">
                <span className="line-through text-gray-700">
                   ₹{packageData.packagePrice}
                </span>
                <span className="font-medium text-green-700">
                   ₹{packageData.packageDiscountPrice}
                </span>
              </p>
            ) : (
              <p className="font-medium text-green-700 text-lg">
                 ₹{packageData.packagePrice}
              </p>
            )}
          </div>
          {/* price & rating */}
        </div>
      </div>
    </Link>
  );
};

export default PackageCard;
