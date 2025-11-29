import React, { useEffect, useState } from "react";
import { FaClock, FaMapMarkerAlt } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import DropIn from "braintree-web-drop-in-react";
import axios from "axios";

const Booking = () => {
  const { currentUser } = useSelector((state) => state.user);
  const params = useParams();
  const navigate = useNavigate();
  const [packageData, setPackageData] = useState({
    packageName: "",
    packageDescription: "",
    packageDestination: "",
    packageDays: 1,
    packageNights: 1,
    packageAccommodation: "",
    packageTransportation: "",
    packageMeals: "",
    packageActivities: "",
    packagePrice: 500,
    packageDiscountPrice: 0,
    packageOffer: false,
    packageRating: 0,
    packageTotalRatings: 0,
    packageImages: [],
  });
  const [loading, setLoading] = useState(false);
  const [bookingData, setBookingData] = useState({
    totalPrice: 0,
    packageDetails: null,
    buyer: null,
    persons: 1,
    date: null,
  });
  const [clientToken, setClientToken] = useState("");
  const [instance, setInstance] = useState("");
  const [currentDate, setCurrentDate] = useState("");

  const getPackageData = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `/api/package/get-package-data/${params?.packageId}`
      );
      const data = await res.json();
      if (data?.success) {
        setPackageData(data.packageData);
        setLoading(false);
      } else {
        setLoading(false);
        alert(data?.message || "Something went wrong!");
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const getToken = async () => {
    try {
      const { data } = await axios.get(`/api/package/braintree/token`);
      setClientToken(data?.clientToken);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getToken();
  }, [currentUser]);

  useEffect(() => {
    if (params?.packageId) getPackageData();
    const date = new Date().toISOString().substring(0, 10);
    const d = date.substring(0, 8) + (parseInt(date.substring(8)) + 1);
    setCurrentDate(d);
  }, [params?.packageId]);

  useEffect(() => {
    if (packageData && params?.packageId) {
      setBookingData({
        ...bookingData,
        packageDetails: params?.packageId,
        buyer: currentUser?._id,
        totalPrice: packageData?.packageDiscountPrice
          ? packageData.packageDiscountPrice * bookingData.persons
          : packageData.packagePrice * bookingData.persons,
      });
    }
  }, [packageData, params]);

  const handleBookPackage = async () => {
    if (
      !bookingData.packageDetails ||
      !bookingData.buyer ||
      bookingData.totalPrice <= 0 ||
      bookingData.persons <= 0 ||
      !bookingData.date
    ) {
      alert("All fields are required!");
      return;
    }
    try {
      setLoading(true);
      const res = await fetch(`/api/booking/book-package/${params?.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });
      const data = await res.json();
      setLoading(false);
      if (data?.success) {
        alert(data?.message);
        navigate(
          `/profile/${currentUser?.user_role === 1 ? "admin" : "user"}`
        );
      } else {
        alert(data?.message);
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const packageImage =
    packageData.packageImages?.[0] ||
    "/default-image.jpg"; // fallback if no image

  return (
    <div className="w-full flex flex-col items-center mt-6">
      <div className="w-[95%] flex flex-col items-center p-6 rounded shadow-2xl gap-3">
        <h1 className="text-center font-bold text-2xl">Book Package</h1>
        <div className="w-full flex flex-wrap justify-center gap-6">
          {/* User Info */}
          <div className="pr-3 md:border-r md:pr-6 flex flex-col gap-3">
            <label className="font-semibold">Username:</label>
            <input
              type="text"
              value={currentUser.username}
              disabled
              className="p-1 rounded border border-black"
            />
            <label className="font-semibold">Email:</label>
            <input
              type="email"
              value={currentUser.email}
              disabled
              className="p-1 rounded border border-black"
            />
            <label className="font-semibold">Address:</label>
            <textarea
              value={currentUser.address}
              disabled
              maxLength={200}
              className="p-1 rounded border border-black resize-none"
            />
            <label className="font-semibold">Phone:</label>
            <input
              type="text"
              value={currentUser.phone}
              disabled
              className="p-1 rounded border border-black"
            />
          </div>
          {/* Package Info */}
          <div className="pl-3 md:border-l md:pl-6 flex flex-col gap-3">
            <div className="flex gap-4">
              <div className="w-[120px] h-[120px] md:w-[160px] md:h-[160px] rounded overflow-hidden border">
                <img
  src={`http://localhost:8000/uploads/packageImages/${packageData.packageImages[0]}`}
  alt="Package"
  className="w-full h-full object-cover"
/>

              </div>
              <div className="flex flex-col gap-1">
                <p className="font-semibold text-lg capitalize">
                  {packageData.packageName}
                </p>
                <p className="flex gap-2 text-green-700 font-semibold capitalize items-center">
                  <FaMapMarkerAlt /> {packageData.packageDestination}
                </p>
                {(packageData.packageDays > 0 || packageData.packageNights > 0) && (
                  <p className="flex items-center gap-2">
                    <FaClock />
                    {packageData.packageDays > 0 &&
                      `${packageData.packageDays} ${
                        packageData.packageDays > 1 ? "Days" : "Day"
                      }`}
                    {packageData.packageDays > 0 &&
                      packageData.packageNights > 0 &&
                      " - "}
                    {packageData.packageNights > 0 &&
                      `${packageData.packageNights} ${
                        packageData.packageNights > 1 ? "Nights" : "Night"
                      }`}
                  </p>
                )}
              </div>
            </div>
            {/* Date Picker */}
            <div className="flex flex-col">
              <label className="font-semibold">Select Date:</label>
              <input
                type="date"
                min={currentDate || ""}
                onChange={(e) =>
                  setBookingData({ ...bookingData, date: e.target.value })
                }
                className="border rounded w-max p-1"
              />
            </div>
            {/* Price */}
            <p className="text-xl font-semibold">
              Price:{" "}
              {packageData.packageOffer ? (
                <>
                  <span className="line-through text-gray-700">
                     ₹{packageData.packagePrice}
                  </span>{" "}
                  - <span>${packageData.packageDiscountPrice}</span>
                  <span className="text-green-700 bg-green-700 text-white p-1 rounded ml-2">
                    {Math.floor(
                      ((packageData.packagePrice -
                        packageData.packageDiscountPrice) /
                        packageData.packagePrice) *
                        100
                    )}
                    % Off
                  </span>
                </>
              ) : (
                <span className="text-green-700"> ₹{packageData.packagePrice}</span>
              )}
            </p>
            {/* Persons */}
            <div className="flex items-center border-2 w-max">
              <button
                className="p-2 font-semibold"
                onClick={() => {
                  if (bookingData.persons > 1) {
                    setBookingData({
                      ...bookingData,
                      persons: bookingData.persons - 1,
                    });
                  }
                }}
              >
                -
              </button>
              <input
                type="text"
                value={bookingData.persons}
                disabled
                className="border w-10 text-center text-lg"
              />
              <button
                className="p-2 font-semibold"
                onClick={() => {
                  if (bookingData.persons < 10) {
                    setBookingData({
                      ...bookingData,
                      persons: bookingData.persons + 1,
                    });
                  }
                }}
              >
                +
              </button>
            </div>
            <p className="text-xl font-semibold">
              Total Price:{" "}
              <span className="text-green-700">
                ₹
                {(packageData.packageDiscountPrice || packageData.packagePrice) *
                  bookingData.persons}
              </span>
            </p>
            {/* Payment */}
            {clientToken && (
              <>
                <DropIn
                  options={{
                    authorization: clientToken,
                    paypal: { flow: "vault" },
                  }}
                  onInstance={(instance) => setInstance(instance)}
                />
                <button
                  onClick={handleBookPackage}
                  disabled={loading || !instance || !currentUser?.address}
                  className="p-2 bg-blue-600 text-white rounded hover:opacity-90"
                >
                  {loading ? "Processing..." : "Book Now"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
