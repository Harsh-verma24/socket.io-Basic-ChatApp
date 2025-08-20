import { useEffect, useState } from "react";
import io from "socket.io-client";
import "./App.css";

const server = io("http://localhost:5001");


function App() {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);


  const chatHandler = async (e) => {
    e.preventDefault();
    server.emit("chat", msg);
    setMsg("");
  };

  useEffect(() => {
    server.on("chat", (payload) => {
      setChat((prev) =>([...prev, payload]));
    });

    return () => server.off("chat");
  }, []);
  return (
    <>
      <div>
        <form>
          {chat.map((text, i) => (
            <div key={i}>
              <span>{text.user}</span>
              <p>{text.chat}</p>
            </div>
          ))}
        </form>
        <form onSubmit={chatHandler}>
          <input
            type="text"
            name="chat"
            placeholder="send chat"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
          />
          <button type="submit">send</button>
        </form>
      </div>
    </>
  );
}

export default App;
