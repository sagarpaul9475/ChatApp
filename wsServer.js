const ws = require("ws");
const jwt = require("jsonwebtoken");
const Message = require("./models/messageModel");
const { User } = require("./models/userModels");

const createWebSocketServer = (server) => {
  const wss = new ws.WebSocketServer({ server });

  wss.on("connection", async (connection, req) => {

    // ✅ Extract token from cookies
const url = new URL(req.url, "http://localhost");
const token = url.searchParams.get("token");

if (token) {
  try {
    const userData = jwt.verify(token, process.env.JWTPRIVATEKEY);

    const { _id, firstName, lastName } = userData;

    connection.userId = _id;
    connection.username = `${firstName} ${lastName}`;

    console.log("✅ Connected user:", connection.username);
  } catch (err) {
    console.log("JWT Error:", err);
  }
}

    // ✅ Function to notify all users
    const notifyAboutOnlinePeople = async () => {
      const onlineUsers = await Promise.all(
        Array.from(wss.clients)
          .filter((client) => client.userId) // ✅ remove undefined users
          .map(async (client) => {
            const user = await User.findById(client.userId);

            return {
              userId: client.userId,
              username: client.username,
              avatarLink: user?.avatarLink || null,
            };
          })
      );

      console.log("🟢 Online Users:", onlineUsers);

      [...wss.clients].forEach((client) => {
        client.send(
          JSON.stringify({
            online: onlineUsers,
          })
        );
      });
    };

    // ✅ Call only after userId is set
    if (connection.userId) {
      await notifyAboutOnlinePeople();
    }

    // ✅ Heartbeat (keep connection alive)
    connection.isAlive = true;

    connection.timer = setInterval(() => {
      connection.ping();

      connection.deathTimer = setTimeout(() => {
        connection.isAlive = false;
        clearInterval(connection.timer);
        connection.terminate();

        notifyAboutOnlinePeople();
        console.log("🔴 Connection dead");
      }, 1000);
    }, 5000);

    connection.on("pong", () => {
      clearTimeout(connection.deathTimer);
    });

    // ✅ Handle messages
    connection.on("message", async (message) => {
      try {
        const messageData = JSON.parse(message.toString());
        const { recipient, text } = messageData;

        // ❌ Prevent invalid messages
        if (!recipient || !text || !connection.userId) {
          console.log("❌ Invalid message:", messageData);
          return;
        }

        // ✅ Save message
        const msgDoc = await Message.create({
          sender: connection.userId,
          recipient,
          text,
        });

        console.log("📨 Message saved:", msgDoc._id);

        // ✅ Send message to recipient
        [...wss.clients].forEach((client) => {
          console.log("Checking client:", client.userId);

          if (client.userId?.toString() === recipient?.toString()) {
            console.log("✅ Message delivered to:", recipient);

            client.send(
              JSON.stringify({
                sender: connection.userId,
                senderName: connection.username,
                text,
                id: msgDoc._id,
              })
            );
          }
        });
      } catch (err) {
        console.log("❌ Message Error:", err);
      }
    });

    // ✅ When connection closes
    connection.on("close", () => {
      console.log("🔴 User disconnected:", connection.username);
      notifyAboutOnlinePeople();
    });
  });
};

module.exports = createWebSocketServer;