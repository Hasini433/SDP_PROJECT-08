import { useState } from "react";

export default function PostUpdate() {
  const [msg, setMsg] = useState("");

  return (
    <div>
      <h2>Post an Update</h2>
      <input 
        type="text"
        placeholder="Enter update..."
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
      />
      <br/><br/>
      <button onClick={() => alert("Posted: " + msg)}>Post Update</button>
    </div>
  );
}