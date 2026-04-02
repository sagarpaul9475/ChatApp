import React, { useState } from "react";
import Contact from "./Contact";

const OnlineUsersList = ({
  onlinePeople,
  offlinePeople,
  selectedUserId,
  setSelectedUserId,
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  // 🔍 Filter online users
  const filteredOnlinePeople = Object.keys(onlinePeople).filter(
    (userId) => {
      const username = onlinePeople[userId]?.username || "";
      return username
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
    }
  );

  // 🔍 Filter offline users
  const filteredOfflinePeople = Object.keys(offlinePeople).filter(
    (userId) => {
      const { firstName = "", lastName = "" } =
        offlinePeople[userId] || {};
      const fullName = `${firstName} ${lastName}`;
      return fullName
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
    }
  );

  return (
    <section className="w-[29%] py-3 border-r border-gray-700 px-2 lg:px-4 bg-gray-900 text-white">
      
      {/* Search */}
      <div className="flex items-center gap-2 p-2 px-3 bg-gray-800 rounded-lg mb-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-5 h-5 hidden sm:block"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
          />
        </svg>

        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-transparent outline-none text-sm"
        />
      </div>

      {/* Users List */}
      <div className="max-h-[85vh] overflow-auto no-scrollbar flex flex-col gap-2">
        
        {/* Online Users */}
        {filteredOnlinePeople.map((userId) => {
          const { username, avatarLink } = onlinePeople[userId];

          return (
            <Contact
              key={userId}
              userId={userId}
              username={username}
              selectedUserId={selectedUserId}
              setSelectedUserId={setSelectedUserId}
              isOnline={true}
              avatarLink={avatarLink}
            />
          );
        })}

        {/* Offline Users */}
        {filteredOfflinePeople.map((userId) => {
          const { _id, firstName, lastName, avatarLink } =
            offlinePeople[userId];

          return (
            <Contact
              key={_id}
              userId={_id}
              username={`${firstName} ${lastName}`}
              selectedUserId={selectedUserId}
              setSelectedUserId={setSelectedUserId}
              isOnline={false}
              avatarLink={avatarLink}
            />
          );
        })}
      </div>
    </section>
  );
};

export default OnlineUsersList;