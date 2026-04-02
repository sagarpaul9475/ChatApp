import React from "react";

export default function Avatar({ username, userId, isOnline, avatarLink }) {
  const colors = [
    "#90CDF4",
    "#F56565",
    "#D6BCFA",
    "#BC85E0",
    "#7F9CF5",
    "#F6AD55",
    "#F687B3",
    "#68D391",
    "#FBBF24",
    "#4299E1",
  ];

  // ✅ Safe userId handling
  const userIdBase10 = userId
    ? parseInt(userId.substring(10), 16)
    : 0;

  const colorIndex = userIdBase10 % colors.length;
  const color = colors[colorIndex];

  const squircleStyles = {
    "--squircle-bg-color": color,
  };

  return (
    <div className="relative">
      
      {/* Avatar Shape */}
      <div className="squircle text-black" style={squircleStyles}>
        <div
          className="squircle__inline text-xl text-white uppercase"
          style={{ textShadow: "0.4px 0.4px 1px gray" }}
        >
          {username && avatarLink ? (
            <img
              src={avatarLink}
              className="h-10 w-10 object-cover rounded-md"
              alt={username}
            />
          ) : (
            <span>{username?.[0]}</span>
          )}
        </div>
      </div>

      {/* 🟢 Online Indicator */}
      {isOnline && (
        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900"></span>
      )}

      {/* Styles */}
      <style>
        {`
        .squircle {
          --squircle-size: 44px;
          --squircle-radii: 50% / 10%;
          aspect-ratio: 1;
          display: grid;
          width: var(--squircle-size);
        }

        .squircle::before,
        .squircle::after {
          align-self: center;
          background-color: var(--squircle-bg-color, #6B8AFD);
          content: "";
          grid-column: 1;
          grid-row: 1;
          justify-self: center;
          border-radius: var(--squircle-radii);
          height: 115%;
          width: 100%;
        }

        .squircle::after {
          transform: rotate(90deg);
        }

        .squircle__inline {
          border-radius: 7%;
          display: grid;
          place-content: center;
          position: absolute;
          inset: 5%;
          z-index: 1;
        }
      `}
      </style>
    </div>
  );
}