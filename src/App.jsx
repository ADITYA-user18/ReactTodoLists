import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import "./App.css";
import Navbar from "./components/Navbar";
import "./index.css";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  
  useEffect(() => {
    let todostring = localStorage.getItem("todos");
    if (todostring) {
      let savedTodos = JSON.parse(todostring);
      setTodos(savedTodos);
    }
  }, []);

  const saveToLS = (newTodos) => {
    localStorage.setItem("todos", JSON.stringify(newTodos));
  };

  const handleAdd = () => {
    const newTodos = [...todos, { id: uuidv4(), Todo: todo }];
    setTodos(newTodos);
    setTodo(""); 
    saveToLS(newTodos);
  };

  const handleEdit = (e, id) => {
    let t = todos.find((i) => i.id === id);
    setTodo(t.Todo);
    let newTodos = todos.filter((item) => item.id !== id);
    setTodos(newTodos);
    saveToLS(newTodos);
  };

  const handleDelete = (e, id) => {
    let newTodos = todos.filter((item) => item.id !== id);
    setTodos(newTodos);
    saveToLS(newTodos);
  };

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const handleCheckbox = (e) => {
    const id = e.target.name;
    const newTodos = todos.map((item) => {
      if (item.id === id) {
        return { ...item, isCompleted: !item.isCompleted };
      }
      return item;
    });
    setTodos(newTodos);
    saveToLS(newTodos);
  };

  return (
    <>
      <Navbar />
      <div className="development w-[1200px] bg-red-200 my-8 mx-auto rounded-2xl text-start min-h-[400px] ">
        <div className="insider ml-3 ">
          <h1 className="text-3xl font-bold text-red-500 ">ToDo Lists</h1>
          <div className="inputs my-3">
            <input
              value={todo}
              onChange={handleChange}
              type="text"
              placeholder="Enter your todo lists here.."
              className="border-red-700 border-1 rounded-b-md focus:outline-none h-9 w-90 placeholder:text-red-900 placeholder:p-1.8 text-red-950 pl-2 "
            />
            <button
              className="ml-5 bg-red-600 text-amber-50 h-9 w-20 rounded-e-sm hover:bg-red-950"
              onClick={() => {
                if (todo.trim() === "") {
                  alert("Write the text to add");
                } else {
                  handleAdd();
                }
              }}
            >
              Save
            </button>
          </div>
        </div>
        <h1 className="text-3xl font-bold text-red-500 ml-3">Your ToDo</h1>
        {todos.map((item) => {
          return (
            <div key={item.id} className="details flex justify-between">
              <input
                type="checkbox"
                checked={item.isCompleted}
                name={item.id}
                onChange={handleCheckbox}
                className="ml-3 mb-6"
              />
              <p className={`mr-210 my-1.5 ${item.isCompleted ? "line-through" : ""}`}>
                {item.Todo}
              </p>
              <div className="btns mr-6 my-3 ">
                <button
                  className="ml-5 bg-red-600 text-amber-50 h-9 w-20 rounded-ee-2xl hover:bg-red-950"
                  onClick={(e) => handleEdit(e, item.id)}
                >
                  Edit
                </button>
                <button
                  className="ml-5 bg-red-600 text-amber-50 h-9 w-20 rounded-ee-2xl hover:bg-red-950"
                  onClick={(e) => handleDelete(e, item.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default App;