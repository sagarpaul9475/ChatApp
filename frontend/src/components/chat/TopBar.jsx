import React from "react";

const TopBar = ({
  setSelectedUserId,
  selectedUserId,
  offlinePeople,
  onlinePeople,
}) => {
  const user =
    onlinePeople[selectedUserId] || offlinePeople[selectedUserId];

  const isOnline = !!onlinePeople[selectedUserId];

  return (
    <div className="absolute top-0 left-0 w-full flex items-center gap-4 px-4 py-3 bg-gray-800 text-white border-b border-gray-700 z-10">

      {/* Back Button */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-6 h-6 cursor-pointer"
        onClick={() => setSelectedUserId(null)}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
        />
      </svg>

      {/* User Info */}
      {user && (
        <div className="flex items-center gap-3">
          <span className="text-lg font-medium">
            {isOnline
              ? user.username
              : `${user.firstName || ""} ${user.lastName || ""}`}
          </span>

          {/* Status Dot */}
          <span
            className={`h-3 w-3 rounded-full ${
              isOnline ? "bg-green-500" : "bg-gray-500"
            }`}
          ></span>
        </div>
      )}
    </div>
  );
};

export default TopBar;