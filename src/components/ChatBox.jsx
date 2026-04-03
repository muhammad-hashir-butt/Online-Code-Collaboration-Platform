import { useState } from "react";

export default function ChatBox({ messages, sendMessage }) {
  const [text, setText] = useState("");

  return (
    <div className="w-1/4 bg-gray-800 p-2 flex flex-col">
      <div className="flex-1 overflow-y-auto">
        {messages.map((m, i) => (
          <div key={i} className="text-white text-sm">
            <b>{m.sender}</b>: {m.content}
          </div>
        ))}
      </div>

      <input
        className="p-2"
        placeholder="Type..."
        value={text}
        onChange={(e)=>setText(e.target.value)}
        onKeyDown={(e)=>{
          if(e.key==="Enter"){
            sendMessage(text);
            setText("");
          }
        }}
      />
    </div>
  );
}