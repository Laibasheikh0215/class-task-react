import { useState } from "react";

export default function LiveInput() {
  const [text, setText] = useState("");

  return (
    <div>
      <input onChange={(e) => setText(e.target.value)} />
      <h3>You typed: {text}</h3>
    </div>
  );
}
