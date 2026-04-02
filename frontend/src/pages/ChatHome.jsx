import React, { useEffect, useState } from "react";
import { useProfile } from "../context/profileContext";
import Cookies from "js-cookie";
import axios from "axios";
import ChatMessages from "../components/chat/ChatMessages";
import MessageInputForm from "../components/chat/MessageInputForm";
import Nav from "../components/chat/Nav";
import OnlineUsersList from "../components/chat/OnlineUserList";
import TopBar from "../components/chat/TopBar";
import { socketUrl } from "../../apiConfig";
import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";

const ChatHome = () => {
  const [ws, setWs] = useState(null);
  const [onlinePeople, setOnlinePeople] = useState({});
  const [offlinePeople, setOfflinePeople] = useState({});
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  const { userDetails } = useProfile();
  const { isAuthenticated, checkAuth } = useAuth();
  const navigate = useNavigate();

  // 🔌 Connect WebSocket
  const connectToWebSocket = () => {
    const token = Cookies.get("authToken");
    const socket = new WebSocket(`${socketUrl}?token=${token}`);
    socket.addEventListener("message", handleMessage);
    socket.addEventListener("close", () => {
      setTimeout(connectToWebSocket, 1000); // reconnect
    });
    setWs(socket);
  };

  useEffect(() => {
    connectToWebSocket();
  }, []);

  // 📩 Fetch messages
  useEffect(() => {
    const fetchMessages = async () => {
      if (selectedUserId) {
        try {
          const res = await axios.get(
            `/api/user/messages/${selectedUserId}`
          );
          setMessages(res.data);
        } catch (error) {
          console.error("Error fetching messages:", error);
        }
      }
    };
    fetchMessages();
  }, [selectedUserId]);

  // 👥 Fetch people
  useEffect(() => {
    axios.get("/api/user/people").then((res) => {
      const offline = res.data
        .filter((p) => p._id !== userDetails?._id)
        .filter((p) => !onlinePeople[p._id]);

      const formatted = offline.map((p) => ({
        ...p,
        avatarLink: p.avatarLink,
      }));

      setOfflinePeople(
        formatted.reduce((acc, p) => {
          acc[p._id] = p;
          return acc;
        }, {})
      );
    });
  }, [onlinePeople, userDetails]);

  // 🟢 Show online users
  const showOnlinePeople = (peopleArray) => {
    const people = {};
    peopleArray.forEach(({ userId, username, avatarLink }) => {
      if (userId?.toString() !== userDetails?._id?.toString()) {
        people[userId] = { username, avatarLink };
      }
    });
    setOnlinePeople(people);
  };

  // 📡 Handle WS message
  const handleMessage = (ev) => {
    const data = JSON.parse(ev.data);

    if ("online" in data) {
      showOnlinePeople(data.online);
    } else if ("text" in data) {
      if (data.sender === selectedUserId) {
        setMessages((prev) => [...prev, data]);
      }
    }
  };

  // ✉️ Send message
  const sendMessage = (ev) => {
    if (ev) ev.preventDefault();
    if (!newMessage || !selectedUserId) return;

    ws?.send(
      JSON.stringify({
        text: newMessage,
        recipient: selectedUserId,
      })
    );

    setMessages((prev) => [
      ...prev,
      {
        text: newMessage,
        sender: userDetails._id,
        recipient: selectedUserId,
        _id: Date.now(),
      },
    ]);

    setNewMessage("");
  };

  // 🔐 Auth check
  useEffect(() => {
    const check = async () => {
      await checkAuth();
      if (!isAuthenticated) navigate("/");
    };
    check();
  }, [isAuthenticated, navigate, checkAuth]);

  return (
    <div className="flex min-h-screen bg-gray-900 text-white">
      <Nav />

      <OnlineUsersList
        onlinePeople={onlinePeople}
        selectedUserId={selectedUserId}
        setSelectedUserId={setSelectedUserId}
        offlinePeople={offlinePeople}
      />

      <section className="w-[71%] lg:w-[62%] relative pb-16">
        {selectedUserId && (
          <TopBar
            selectedUserId={selectedUserId}
            setSelectedUserId={setSelectedUserId}
            offlinePeople={offlinePeople}
            onlinePeople={onlinePeople}
          />
        )}

        <ChatMessages
          messages={messages}
          userDetails={userDetails}
          selectedUserId={selectedUserId}
        />

        <div className="absolute bottom-0 w-full flex justify-center p-2">
          <MessageInputForm
            newMessage={newMessage}
            setNewMessage={setNewMessage}
            sendMessage={sendMessage}
            selectedUserId={selectedUserId}
          />
        </div>
      </section>
    </div>
  );
};

export default ChatHome;