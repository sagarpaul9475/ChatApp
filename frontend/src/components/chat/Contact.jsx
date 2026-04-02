import React from "react";
import Avatar from "./Avatar";

const Contact = ({
  userId,
  username,
  selectedUserId,
  setSelectedUserId,
  isOnline,
  avatarLink,
}) => {
  const isSelected = selectedUserId === userId;

  return (
    <li
      className={`flex items-center justify-between gap-3 cursor-pointer capitalize py-2 lg:py-3 px-2 lg:px-5 rounded-[1.3rem] ${
        isSelected ? "bg-indigo-600" : "hover:bg-gray-800"
      }`}
      onClick={() => {
        setSelectedUserId(userId);
        console.log(userId);
      }}
    >
      {/* Left: Avatar + Name */}
      <div className="flex items-center gap-3">
        <Avatar
          userId={userId}
          username={username}
          isOnline={isOnline}
          avatarLink={avatarLink}
        />

        <span className="text-xs lg:text-base text-white">
          {username}
        </span>
      </div>

      {/* Right: Status */}
      {isOnline && (
        <span className="text-xs rounded-full bg-green-500 px-2 py-1 text-white">
          Active
        </span>
      )}
    </li>
  );
};

export default Contact;