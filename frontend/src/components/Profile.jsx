import React, { useEffect, useState } from "react";
import axios from "axios";
import Nav from "./chat/Nav";
import { useProfile } from "../context/profileContext";
import SelectAvatar from "./SelectAvatar";

const Profile = () => {
  const { userDetails } = useProfile();

  const [formData, setFormData] = useState({});
  const [selectedLink, setSelectedLink] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put("/api/user/profile/update", {
        ...formData,
        avatarLink: selectedLink,
      });

      console.log(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (userDetails) {
      setFormData(userDetails);
    }
  }, [userDetails]);

  return (
    <div className="flex min-h-screen bg-gray-900 text-white">
      <Nav />

      <div className="w-full flex items-center justify-center p-6">
        <div className="max-w-xl w-full bg-gray-800 p-6 rounded-lg shadow">
          
          <h2 className="mb-4 text-2xl font-bold">
            Update Profile
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 mb-4 sm:grid-cols-2">
              
              {/* First Name */}
              <div>
                <label className="block mb-2 text-sm">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  className="w-full p-2 rounded bg-gray-700 border border-gray-600"
                  value={formData?.firstName || ""}
                  placeholder="First Name"
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Last Name */}
              <div>
                <label className="block mb-2 text-sm">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  className="w-full p-2 rounded bg-gray-700 border border-gray-600"
                  value={formData?.lastName || ""}
                  placeholder="Last Name"
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Email */}
              <div className="sm:col-span-2">
                <label className="block mb-2 text-sm">
                  Email
                </label>
                <input
                  type="text"
                  disabled
                  className="w-full p-2 rounded bg-gray-700 border border-gray-600 opacity-70"
                  value={userDetails?.email || ""}
                />
              </div>
            </div>

            {/* Avatar */}
            <SelectAvatar
              setSelectedLink={setSelectedLink}
              selectedLink={selectedLink}
            />

            {/* Submit */}
            <div className="mt-4">
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 py-2 rounded"
              >
                Update Profile
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;