import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

const UpdatePackage = () => {
  const params = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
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
    packageImages: [], // Existing images URLs
  });

  const [images, setImages] = useState([]); // New images selected
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch existing package data
  const getPackageData = async () => {
    try {
      const res = await fetch(`/api/package/get-package-data/${params.id}`);
      const data = await res.json();
      if (data?.success) {
        setFormData({
          packageName: data.packageData.packageName,
          packageDescription: data.packageData.packageDescription,
          packageDestination: data.packageData.packageDestination,
          packageDays: data.packageData.packageDays,
          packageNights: data.packageData.packageNights,
          packageAccommodation: data.packageData.packageAccommodation,
          packageTransportation: data.packageData.packageTransportation,
          packageMeals: data.packageData.packageMeals,
          packageActivities: data.packageData.packageActivities,
          packagePrice: data.packageData.packagePrice,
          packageDiscountPrice: data.packageData.packageDiscountPrice,
          packageOffer: data.packageData.packageOffer,
          packageImages: data.packageData.packageImages || [],
        });
      } else {
        alert(data.message || "Failed to load package data");
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (params.id) getPackageData();
  }, [params.id]);

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [id]: type === "checkbox" ? checked : value,
    });
  };

  const handleDeleteImage = (index) => {
    setFormData({
      ...formData,
      packageImages: formData.packageImages.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.packageName || !formData.packageDescription || !formData.packageDestination) {
      alert("Name, Description, and Destination are required");
      return;
    }

    if (formData.packagePrice <= 0) {
      alert("Price should be greater than 0");
      return;
    }

    if (formData.packageOffer === false) {
      formData.packageDiscountPrice = 0;
    }

    if (formData.packageDiscountPrice >= formData.packagePrice) {
      alert("Discount Price must be less than Price");
      return;
    }

    if (formData.packageImages.length === 0 && images.length === 0) {
      alert("Please upload at least 1 image");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = new FormData();

      // Append text fields
      for (let key in formData) {
        if (key !== "packageImages") data.append(key, formData[key]);
      }

      // Append new images
      for (let i = 0; i < images.length; i++) {
        data.append("packageImages", images[i]); // must match Multer field name
      }

      // Append existing images URLs
      formData.packageImages.forEach((url) => {
        data.append("existingImages", url); // handle in backend
      });

      const res = await fetch(`/api/package/update-package/${params.id}`, {
        method: "POST",
        body: data,
      });

      const result = await res.json();

      if (!result.success) {
        setError(result.message);
      } else {
        alert(result.message);
        navigate(`/package/${params.id}`);
      }
    } catch (err) {
      console.log(err);
      setError("Failed to update package");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex flex-wrap justify-center gap-4 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full sm:w-[60%] shadow-md rounded-xl p-4 gap-3 flex flex-col items-center"
      >
        <h1 className="text-center text-2xl font-semibold">Update Package</h1>

        {/* Name */}
        <div className="flex flex-col w-full">
          <label htmlFor="packageName">Name:</label>
          <input
            type="text"
            id="packageName"
            value={formData.packageName}
            onChange={handleChange}
            className="border border-black rounded"
          />
        </div>

        {/* Description */}
        <div className="flex flex-col w-full">
          <label htmlFor="packageDescription">Description:</label>
          <textarea
            id="packageDescription"
            value={formData.packageDescription}
            onChange={handleChange}
            className="border border-black rounded resize-none"
          />
        </div>

        {/* Destination */}
        <div className="flex flex-col w-full">
          <label htmlFor="packageDestination">Destination:</label>
          <input
            type="text"
            id="packageDestination"
            value={formData.packageDestination}
            onChange={handleChange}
            className="border border-black rounded"
          />
        </div>

        {/* Days & Nights */}
        <div className="flex flex-wrap w-full gap-2">
          <div className="flex flex-col flex-1">
            <label htmlFor="packageDays">Days:</label>
            <input
              type="number"
              id="packageDays"
              value={formData.packageDays}
              onChange={handleChange}
              className="border border-black rounded"
            />
          </div>
          <div className="flex flex-col flex-1">
            <label htmlFor="packageNights">Nights:</label>
            <input
              type="number"
              id="packageNights"
              value={formData.packageNights}
              onChange={handleChange}
              className="border border-black rounded"
            />
          </div>
        </div>

        {/* Accommodation */}
        <div className="flex flex-col w-full">
          <label htmlFor="packageAccommodation">Accommodation:</label>
          <textarea
            id="packageAccommodation"
            value={formData.packageAccommodation}
            onChange={handleChange}
            className="border border-black rounded resize-none"
          />
        </div>

        {/* Transportation */}
        <div className="flex flex-col w-full">
          <label htmlFor="packageTransportation">
            Transportation: (Selected: {formData.packageTransportation})
          </label>
          <select
            id="packageTransportation"
            value={formData.packageTransportation}
            onChange={handleChange}
            className="border border-black rounded-lg"
          >
            <option value="">Select</option>
            <option>Flight</option>
            <option>Train</option>
            <option>Boat</option>
            <option>Other</option>
          </select>
        </div>

        {/* Meals */}
        <div className="flex flex-col w-full">
          <label htmlFor="packageMeals">Meals:</label>
          <textarea
            id="packageMeals"
            value={formData.packageMeals}
            onChange={handleChange}
            className="border border-black rounded resize-none"
          />
        </div>

        {/* Activities */}
        <div className="flex flex-col w-full">
          <label htmlFor="packageActivities">Activities:</label>
          <textarea
            id="packageActivities"
            value={formData.packageActivities}
            onChange={handleChange}
            className="border border-black rounded resize-none"
          />
        </div>

        {/* Price */}
        <div className="flex flex-col w-full">
          <label htmlFor="packagePrice">Price:</label>
          <input
            type="number"
            id="packagePrice"
            value={formData.packagePrice}
            onChange={handleChange}
            className="border border-black rounded"
          />
        </div>

        {/* Offer */}
        <div className="flex items-center gap-2 w-full">
          <label htmlFor="packageOffer">Offer:</label>
          <input
            type="checkbox"
            id="packageOffer"
            checked={formData.packageOffer}
            onChange={handleChange}
            className="border border-black rounded w-4 h-4"
          />
        </div>

        {formData.packageOffer && (
          <div className="flex flex-col w-full">
            <label htmlFor="packageDiscountPrice">Discount Price:</label>
            <input
              type="number"
              id="packageDiscountPrice"
              value={formData.packageDiscountPrice}
              onChange={handleChange}
              className="border border-black rounded"
            />
          </div>
        )}

        {error && <span className="text-red-600 w-full">{error}</span>}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="bg-green-700 p-3 rounded text-white hover:opacity-95 disabled:opacity-80 w-full"
        >
          {loading ? "Updating..." : "Update Package"}
        </button>
      </form>

      {/* Images Sidebar */}
      <div className="w-full sm:w-[30%] shadow-md rounded-xl p-3 h-max flex flex-col gap-2">
        <div className="flex flex-col w-full">
          <label htmlFor="packageImages">
            Add New Images:
            <span className="text-red-700 text-sm">
              (Max 5 images, each &lt;2MB)
            </span>
          </label>
          <input
            type="file"
            id="packageImages"
            multiple
            onChange={(e) => setImages(e.target.files)}
            className="border border-black rounded"
          />
        </div>

{/* Existing images preview */}
{formData.packageImages.length > 0 && (
  <div className="p-3 w-full flex flex-col justify-center">
    {formData.packageImages.map((image, i) => (
      <div
        key={i}
        className="shadow-xl rounded-lg p-1 flex flex-wrap my-2 justify-between items-center"
      >
        <img
          src={`http://localhost:8000/uploads/packageImages/${image}`} // prepend backend URL
          alt={`Package ${i}`}
          className="h-20 w-20 rounded object-cover"
        />
        <button
          onClick={() => handleDeleteImage(i)}
          type="button"
          className="p-2 text-red-500 hover:cursor-pointer hover:underline"
        >
          Delete
        </button>
      </div>
    ))}
  </div>
)}

{/* New image previews */}
{images.length > 0 && (
  <div className="p-3 w-full flex flex-col justify-center">
    {Array.from(images).map((image, i) => (
      <div
        key={i}
        className="shadow-xl rounded-lg p-1 flex flex-wrap my-2 justify-between"
      >
        <img
          src={URL.createObjectURL(image)}
          alt=""
          className="h-20 w-20 rounded"
        />
      </div>
    ))}
  </div>
)}

      </div>
    </div>
  );
};

export default UpdatePackage;
