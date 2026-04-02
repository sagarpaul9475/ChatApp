import React from "react";

const MessageInputForm = ({
  selectedUserId,
  newMessage,
  setNewMessage,
  sendMessage,
}) => {
  return (
    <>
      {!!selectedUserId && (
        <form
          onSubmit={sendMessage}
          className="relative m-4 w-full max-w-3xl flex items-center"
        >
          {/* Input */}
          <input
            type="text"
            placeholder="Type your message..."
            className="w-full px-4 py-3 rounded-xl bg-gray-800 text-white outline-none pr-12"
            value={newMessage}
            onChange={(ev) => setNewMessage(ev.target.value)}
            required
          />

          {/* Send Button */}
          <button
            type="submit"
            className="absolute right-2 flex items-center justify-center h-10 w-10 rounded-full bg-indigo-600 hover:bg-indigo-700"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5 text-white"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 
                59.768 59.768 0 0 1 3.27 20.875L6 12Z"
              />
            </svg>
          </button>
        </form>
      )}
    </>
  );
};

export default MessageInputForm;