"use client";

import { useState, KeyboardEvent, ChangeEvent } from "react";

interface Todo {
  id: number;
  task: string;
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]); //ts says it's going to be an array from the interface we created above, and so is the empty array you're passing in the useState
  const [inputValue, setInputValue] = useState("");
  const [counter, setCounter] = useState(0);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleKeyUp = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  function addTodo() {
    if (!inputValue.trim()) {
      return;
    }

    const newTodo: Todo = {
      id: counter,
      task: inputValue,
    };

    setTodos([...todos, newTodo]);
    setCounter(counter + 1);
    setInputValue("");
  }

  function deleteTodo(id: number) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* todo card */}
        <div className="m-6 p-6 flex flex-col items-center bg-white border-2 border-gray-200 rounded-lg max-w-[50%] mx-auto">
          <div className="w-full max-w-md">
            <h1 className="text-2xl font-bold text-center mb-4 text-gray-800">
              Todo List
            </h1>

            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onKeyUp={handleKeyUp}
                className="flex-1 h-10 px-3 border border-gray-800 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
                placeholder="Enter a task..."
              />

              <button
                onClick={addTodo}
                className="h-10 px-4 bg-white border border-gray-800 rounded hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Add
              </button>
            </div>

            <ul className="mt-6 space-y-2">
              {todos.map((todo) => (
                <li
                  key={todo.id}
                  className="relative flex items-center h-10 px-2 bg-white border-2 border-gray-200 rounded"
                >
                  <span className="flex-1 text-gray-900">{todo.task}</span>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="absolute right-0 w-8 h-full font-bold text-gray-600 cursor-pointer hover:text-red-600 hover:bg-red-50 transition-colors"
                    aria-label="Delete Todo"
                  >
                    X
                  </button>
                </li>
              ))}
              {todos.length === 0 && (
                <li className="text-center text-gray py-4">
                  No todos yet. Add one Above
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
