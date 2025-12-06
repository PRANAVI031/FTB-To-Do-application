"use client";
import { useState } from "react";
import { CheckSquare, Trash2, Check, Calendar, Bell } from "lucide-react";

interface Todo {
  id: number;
  title: string;
  description: string;
  date: string;
  priority: "low" | "medium" | "high";
  reminder: boolean;
  completed: boolean;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    priority: "medium" as "low" | "medium" | "high",
    reminder: false,
  });

  const addTodo = () => {
    if (formData.title.trim()) {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          ...formData,
          completed: false,
        },
      ]);
      setFormData({
        title: "",
        description: "",
        date: "",
        priority: "medium",
        reminder: false,
      });
    }
  };

  const toggleComplete = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-400/10 rounded-full transform -translate-x-1/2 translate-y-1/2 blur-3xl"></div>
      </div>

      
      <nav className="relative z-20 bg-white/70 backdrop-blur-md border-b border-white/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-orange-600 to-indigo-600 p-2 rounded-lg shadow-lg shadow-blue-500/25">
                <CheckSquare className="text-white" size={24} />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-600 to-indigo-600 bg-clip-text text-transparent">
                Todo List
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-600 hidden sm:block">
                Stay Organized
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Todo List Section */}
      <main className="relative z-10 max-w-3xl mx-auto p-4 mt-8">
        {/* Horizontal Todo Input Box */}
        <div className="bg-white/80 backdrop-blur-md p-4 rounded-lg shadow-lg flex flex-wrap items-center gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter a new todo"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            className="flex-1 border p-2 rounded"
          />
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="border p-2 rounded"
          />
          <select
            value={formData.priority}
            onChange={(e) =>
              setFormData({
                ...formData,
                priority: e.target.value as "low" | "medium" | "high",
              })
            }
            className="border p-2 rounded"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <label className="flex items-center gap-1">
            <input
              type="checkbox"
              checked={formData.reminder}
              onChange={(e) =>
                setFormData({ ...formData, reminder: e.target.checked })
              }
            />
            <Bell size={16} />
          </label>
          <button
            onClick={addTodo}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between border p-3 rounded shadow-sm bg-white"
            >
              <div className="flex items-center gap-3">
                <button onClick={() => toggleComplete(todo.id)}>
                  {todo.completed ? (
                    <Check className="text-green-500" />
                  ) : (
                    <CheckSquare />
                  )}
                </button>
                <div>
                  <h3
                    className={`font-semibold ${
                      todo.completed ? "line-through text-gray-400" : ""
                    }`}
                  >
                    {todo.title}{" "}
                    <span className="text-sm text-gray-500">
                      ({todo.priority})
                    </span>
                  </h3>
                  {todo.date && (
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Calendar size={14} /> {todo.date}
                    </div>
                  )}
                  {todo.reminder && (
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Bell size={14} /> Reminder Set
                    </div>
                  )}
                </div>
              </div>
              <button onClick={() => deleteTodo(todo.id)}>
                <Trash2 className="text-red-500" />
              </button>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
