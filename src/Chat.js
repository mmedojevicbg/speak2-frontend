import React, { useState, useRef, useCallback } from "react";

function Chat() {
  const [chatId, setChatId] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [ws, setWs] = useState(null);
  const messagesRef = useRef([]);
  let websocket = null;

  // Keep ref in sync with state
  React.useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  const handleConnect = (e) => {
    e.preventDefault();
    if (chatId.trim()) {
      websocket = new WebSocket(
        `ws://localhost:18000/chat-room/${chatId}`,
        "eyJhbGciOiJub25lIn0.eyJzdWIiOiIwMDQxYzQ4Yy0zMDgxLTQyYTYtOWY2ZS01NDNhZDJmMjc2MjIiLCJuYW1lIjoiTWFya28iLCJpYXQiOjE3MzYyOTIxMjR9."
      );

      websocket.onopen = () => {
        console.log("WebSocket connected");
        websocket.send("init|");
        websocket.send("get|");
        setWs(websocket);
      };

      websocket.onmessage = (event) => {
        console.log("Message received:", event.data);
        const newMessage = {
          id: Date.now(),
          text: event.data,
          timestamp: new Date(),
        };
        messagesRef.current = [...messagesRef.current, newMessage];
        setMessages([...messagesRef.current]);
      };

      websocket.onerror = (error) => {
        console.error("WebSocket error:", error);
      };

      websocket.onclose = () => {
        console.log("WebSocket disconnected");
        setWs(null);
      };
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim() && ws && ws.readyState === WebSocket.OPEN) {
      ws.send(`send|${message}`);
      setMessage("");
    }
  };

  return (
    <div>
      <h1>Chat</h1>
      <p>Welcome to the chat page!</p>

      <form onSubmit={handleConnect}>
        <input
          type="text"
          placeholder="chat id"
          value={chatId}
          onChange={(e) => setChatId(e.target.value)}
        />
        <button type="submit">Connect</button>
      </form>

      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "8px",
          marginTop: "20px",
          height: "400px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "10px",
            backgroundColor: "#f5f5f5",
          }}
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              style={{
                marginBottom: "10px",
                padding: "8px",
                backgroundColor: "#007bff",
                color: "white",
                borderRadius: "18px",
                maxWidth: "70%",
                alignSelf: "flex-end",
                marginLeft: "auto",
              }}
            >
              {msg.text}
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSendMessage}
          style={{
            display: "flex",
            padding: "10px",
            borderTop: "1px solid #ccc",
          }}
        >
          <input
            type="text"
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{
              flex: 1,
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "20px",
              marginRight: "10px",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "10px 20px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "20px",
              cursor: "pointer",
            }}
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

export default Chat;
