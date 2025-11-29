import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  updateUserStart,
  updateUserSuccess,
  updateUserFailure,
  logOutStart,
  logOutSuccess,
  logOutFailure,
  deleteUserAccountStart,
  deleteUserAccountSuccess,
  deleteUserAccountFailure,
} from "../redux/user/userSlice";
import MyBookings from "./user/MyBookings";
import MyHistory from "./user/MyHistory";
import UpdateProfile from "./user/UpdateProfile";

const Profile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const fileRef = useRef(null);
  const { currentUser, loading } = useSelector((state) => state.user);

  const [activePanelId, setActivePanelId] = useState(1);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    address: "",
    phone: "",
    avatar: "",
  });

useEffect(() => {
  if (currentUser) {
    setFormData({
      username: currentUser.username,
      email: currentUser.email,
      address: currentUser.address,
      phone: currentUser.phone,
      avatar: currentUser.avatar.startsWith("http")
        ? currentUser.avatar
        : `http://localhost:8000${currentUser.avatar}`,
    });
  }
}, [currentUser]);

const handleProfilePhoto = async (photo) => {
  if (!photo) return alert("Please select a photo");

  try {
    dispatch(updateUserStart());

    const form = new FormData();
    form.append("avatar", photo); // must match multer field name

    const res = await fetch(`/api/user/update-profile-photo/${currentUser._id}`, {
      method: "POST",
      body: form, // no JSON headers!
    });

    const data = await res.json();

    if (data.success) {
      // ✅ Update currentUser in redux
      dispatch(updateUserSuccess(data.user));

      // ✅ Update local formData correctly
      setFormData((prev) => ({
        ...prev,
        avatar: data.user.avatar.startsWith("http")
          ? data.user.avatar
          : `http://localhost:8000${data.user.avatar}`,
      }));

      setProfilePhoto(null);
      alert(data.message);
    } else {
      dispatch(updateUserFailure(data.message));
      alert(data.message);
    }
  } catch (error) {
    console.log(error);
    dispatch(updateUserFailure(error.message));
    alert("Something went wrong while uploading photo!");
  }
};

  // ---------------- Logout ----------------
  const handleLogout = async () => {
    try {
      dispatch(logOutStart());
      const res = await fetch("/api/auth/logout");
      const data = await res.json();

      if (!data.success) {
        dispatch(logOutFailure(data.message));
        return;
      }

      dispatch(logOutSuccess());
      navigate("/login");
      alert(data.message);
    } catch (error) {
      console.log(error);
    }
  };

  // ---------------- Delete Account ----------------
  const handleDeleteAccount = async () => {
    if (!currentUser) return;
    const confirmDelete = window.confirm(
      "Are you sure? This account will be permanently deleted!"
    );
    if (!confirmDelete) return;

    try {
      dispatch(deleteUserAccountStart());
      const res = await fetch(`/api/user/delete/${currentUser._id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (!data.success) {
        dispatch(deleteUserAccountFailure(data.message));
        alert(data.message || "Something went wrong!");
        return;
      }

      dispatch(deleteUserAccountSuccess());
      alert(data.message);
      navigate("/login");
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="flex w-full flex-wrap max-sm:flex-col p-2">
      {currentUser ? (
        <>
          {/* Left Panel */}
          <div className="w-[40%] p-3 max-sm:w-full">
            <div className="flex flex-col items-center gap-4 p-3">
              {/* Profile Photo */}
              <div className="w-full flex flex-col items-center relative">
<img
  src={profilePhoto ? URL.createObjectURL(profilePhoto) : formData.avatar}
  alt="Profile"
  className="w-64 min-h-52 max-h-64 rounded-lg cursor-pointer"
  onClick={() => fileRef.current.click()}
/>
                <input
                  type="file"
                  ref={fileRef}
                  accept="image/*"
                  hidden
                  onChange={(e) => setProfilePhoto(e.target.files[0] || null)}
                />
              </div>

              {profilePhoto && (
                <button
                  onClick={() => handleProfilePhoto(profilePhoto)}
                  className="bg-green-700 text-white p-2 mt-3 rounded-lg hover:opacity-90 w-full"
                >
                  {loading ? "Uploading..." : "Upload Photo"}
                </button>
              )}

              {/* User Details */}
              <div className="w-full shadow-2xl rounded-lg p-3 break-all">
                <p className="text-3xl font-semibold m-1">Hi {currentUser.username}!</p>
                <p className="text-lg font-semibold">Email: {currentUser.email}</p>
                <p className="text-lg font-semibold">Phone: {currentUser.phone}</p>
                <p className="text-lg font-semibold">Address: {currentUser.address}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-2 w-full justify-between">
                <button
                  onClick={handleLogout}
                  className="text-red-600 border border-red-600 p-1 rounded-lg hover:bg-red-600 hover:text-white w-full"
                >
                  Logout
                </button>
                <button
                  onClick={() => setActivePanelId(3)}
                  className="bg-gray-500 text-white p-1 rounded-lg hover:bg-gray-700 w-full"
                >
                  Edit Profile
                </button>
              </div>

              <button
                onClick={handleDeleteAccount}
                className="text-red-600 mt-2 hover:underline w-full text-center"
              >
                Delete Account
              </button>
            </div>
          </div>

          {/* Right Panel */}
          <div className="w-[60%] max-sm:w-full">
            <nav className="w-full border-b-4 border-blue-500 mb-2">
              <div className="flex gap-2">
                <button
                  className={activePanelId === 1 ? "p-1 rounded-t bg-blue-500 text-white" : "p-1 rounded-t"}
                  onClick={() => setActivePanelId(1)}
                >
                  Bookings
                </button>
                <button
                  className={activePanelId === 2 ? "p-1 rounded-t bg-blue-500 text-white" : "p-1 rounded-t"}
                  onClick={() => setActivePanelId(2)}
                >
                  History
                </button>
              </div>
            </nav>

            <div className="main flex flex-wrap">
              {activePanelId === 1 && <MyBookings />}
              {activePanelId === 2 && <MyHistory />}
              {activePanelId === 3 && <UpdateProfile />}
            </div>
          </div>
        </>
      ) : (
        <p className="text-red-700">Login First</p>
      )}
    </div>
  );
};

export default Profile;
