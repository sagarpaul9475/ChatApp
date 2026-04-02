import React, { useEffect, useState } from "react";
import axios from "axios";

const SelectAvatar = ({ setSelectedLink, selectedLink }) => {
  const [avatars, setAvatars] = useState([]);

  useEffect(() => {
    const fetchAvatars = async () => {
      try {
        const response = await axios.get("/api/avatar/all");
        setAvatars(response.data.avatars);
      } catch (error) {
        console.error("Error fetching avatars:", error);
      }
    };

    fetchAvatars();
  }, []);

  return (
    <div className="mt-3">
      <p className="block mb-2 text-lg font-medium text-white">
        Choose Avatar
      </p>

      <div className="grid grid-cols-4 gap-3 mb-7">
        {avatars?.map((avatar) => (
          <img
            key={avatar._id}
            src={avatar.link}
            alt={`Avatar ${avatar._id}`}
            onClick={() => setSelectedLink(avatar.link)}
            className={`w-20 h-20 object-cover rounded-full cursor-pointer p-1 bg-gray-700 hover:scale-105 transition ${
              selectedLink === avatar.link
                ? "ring-2 ring-indigo-500"
                : ""
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default SelectAvatar;