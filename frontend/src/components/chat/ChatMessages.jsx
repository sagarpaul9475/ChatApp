import React, { useEffect, useRef } from "react";

const ChatMessages = ({ messages, userDetails, selectedUserId }) => {
  const messagesContainerRef = useRef(null);

  // 🔽 Auto-scroll to latest message
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  return (
    <div
      ref={messagesContainerRef}
      className="absolute bottom-24 w-full px-7 lg:px-20 left-1/2 -translate-x-1/2 overflow-y-auto max-h-[70vh]"
    >
      {!!selectedUserId && (
        <div className="flex flex-col gap-2">
          {messages.map((message) => {
            const isSender = message.sender === userDetails._id;

            return (
              <div
                key={message._id}
                className={`text-white relative group px-5 py-3 max-w-fit ${
                  isSender
                    ? "bg-indigo-600 self-end rounded-l-2xl rounded-br-2xl"
                    : "bg-gray-700 self-start rounded-r-2xl rounded-bl-2xl"
                }`}
              >
                {/* Message Text */}
                <div
                  style={{ wordWrap: "break-word" }}
                  className="max-w-125"
                >
                  {message.text}
                </div>

                {/* Bubble Tail */}
                <div
                  className={`absolute top-0 w-0 h-0 border-b-20 border-b-transparent ${
                    isSender
                      ? "-right-4 border-l-20 border-l-indigo-600"
                      : "-left-4 border-r-20 border-r-gray-700"
                  }`}
                ></div>
              </div>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {selectedUserId && !messages.length && (
        <div className="text-gray-500 flex items-center justify-center h-40">
          Start a conversation 💬
        </div>
      )}
    </div>
  );
};

export default ChatMessages;