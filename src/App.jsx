"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { Checkbox, Label } from "@heroui/react";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
      setInput("");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-300">
      <div className="bg-white shadow-lg rounded-3xl p-16 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-600 mb-4">
          Todo List
        </h1>
        <div className="mb-4 flex">
          <input
            required
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="Add a new todo"
            className="grow px-3 py-2 border rounded-l-lg focus:outline-none focus:ring focus:ring-orange-300"
          />
          <Button
            className="bg-orange-300 text-white px-4 py-2 hover:bg-orange-400"
            onClick={addTodo}
          >
            Add{" "}
          </Button>
        </div>

        <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center p-3 rounded-lg bg-slate-100 border border-gray-200 justify-between"
            >
              <Checkbox
                checked={todo.completed}
                className="pr-[10px]"
                onChange={() =>
                  setTodos(
                    todos.map((t) =>
                      t.id === todo.id ? { ...t, completed: !t.completed } : t,
                    ),
                  )
                }
              >
                <Checkbox.Control>
                  <Checkbox.Indicator />
                </Checkbox.Control>
              </Checkbox>

              <span
                className={`grow ${todo.completed ? "line-through text-gray-500" : "text-gray-800"}`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => {
                  todos.forEach((t) => {
                    if (t.id === todo.id) {
                      const newText = prompt("Edit todo:", t.text);
                      if (newText !== null && newText.trim() !== "") {
                        t.text = newText;
                      }
                    }
                  });
                  setTodos([...todos]);
                }}
                className="ml-2 border-none p-2 rounded-lg bg-green-500 text-white hover:bg-green-600"
              >
                Edit
              </button>

              <button
                onClick={() => setTodos(todos.filter((t) => t.id !== todo.id))}
                className="ml-2 border-none p-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
