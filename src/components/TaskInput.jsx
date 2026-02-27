import { useState } from "react";

function TaskInput({ addTask }) {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("General");

  const handleSubmit = () => {
    if (text.trim() !== "") {
      addTask(text, category);
      setText("");
    }
  };

  return (
    <div className="task-input">
      <input
        type="text"
        placeholder="Enter task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>General</option>
        <option>Work</option>
        <option>Personal</option>
      </select>

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default TaskInput;