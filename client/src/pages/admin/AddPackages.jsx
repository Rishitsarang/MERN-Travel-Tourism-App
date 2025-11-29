import React, { useState } from "react";

const AddPackages = () => {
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
  });
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [id]: type === "checkbox" ? checked : value,
    });
  };

  const handleDeleteImage = (index) => {
    setImages([...images].filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.packageName || !formData.packageDescription || !formData.packageDestination) {
      alert("Name, Description, and Destination are required");
      return;
    }

    if (images.length === 0) {
      alert("You must upload at least 1 image");
      return;
    }

    if (formData.packageOffer === false) {
      formData.packageDiscountPrice = 0;
    }

    try {
      setLoading(true);
      setError("");

      const data = new FormData();

      // Append all text fields
      for (let key in formData) {
        data.append(key, formData[key]);
      }

      // Append images (must match Multer field name)
      for (let i = 0; i < images.length; i++) {
        data.append("packageImages", images[i]);
      }

      const res = await fetch("/api/package/create-package", {
        method: "POST",
        body: data,
      });

      const result = await res.json();

      if (!result.success) {
        setError(result.message);
      } else {
        alert(result.message);

        // Reset form
        setFormData({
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
        });
        setImages([]);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to add package");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex justify-center p-3">
      <form
        onSubmit={handleSubmit}
        className="w-4/5 shadow-md rounded-xl p-3 gap-2 flex flex-col items-center"
      >
        <h1 className="text-center text-2xl font-semibold">Add Package</h1>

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

        {/* Other fields */}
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
          <label htmlFor="packageTransportation">Transportation:</label>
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

        {/* Images */}
        <div className="flex flex-col w-full">
          <label htmlFor="packageImages">
            Images:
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

        {/* Error */}
        {error && <span className="text-red-600 w-full">{error}</span>}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="bg-green-700 p-3 rounded text-white hover:opacity-95 disabled:opacity-80 w-full"
        >
          {loading ? "Loading..." : "Add Package"}
        </button>

        {/* Image previews */}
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
      </form>
    </div>
  );
};

export default AddPackages;
