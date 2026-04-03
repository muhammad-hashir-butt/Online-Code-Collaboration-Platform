import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import socket from "../services/socket";
import CodeEditor from "../components/Editor";
import ChatBox from "../components/ChatBox";

export default function EditorPage() {
  const { id } = useParams();

  const [code, setCode] = useState("// start coding...");
  const [language, setLanguage] = useState("javascript");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.emit("join_session", id);

    socket.on("code_change", (newCode) => {
      setCode(newCode);
    });

    socket.on("receive_message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.emit("leave_session", id);
    };
  }, []);

  const handleCodeChange = (value) => {
    setCode(value);
    socket.emit("code_change", { room: id, code: value });
  };

  const sendMessage = (text) => {
    const msg = { content: text, sender: "User" };
    socket.emit("send_message", { room: id, msg });
  };

  return (
    <div className="flex">
      <div className="w-3/4">
        <select
          onChange={(e)=>setLanguage(e.target.value)}
          className="bg-gray-800 text-white p-2"
        >
          <option value="javascript">JS</option>
          <option value="python">Python</option>
          <option value="cpp">C++</option>
        </select>

        <CodeEditor
          code={code}
          setCode={handleCodeChange}
          language={language}
        />
      </div>

      <ChatBox messages={messages} sendMessage={sendMessage} />
    </div>
  );
}