import React, { useState } from "react";
import Header from "./MyComponents/Header";
import TodoItems from "./MyComponents/TodoItems";
import Todo from "./MyComponents/Todo";
import AddTodo from "./MyComponents/AddTodo";
import Footer from "./MyComponents/Footer";

function App() {
  const [todos, setTodos] = useState([

  ]);

  const addTodo = (title, description) => {
    let sno = todos.length + 1;
    const newTodo = { sno, title, description };
    setTodos([...todos, newTodo]);
  };

  const onDelete = (todo) => {
    setTodos(todos.filter((e) => e !== todo));
  };

  return (
    <>
      <Header title="My Todo App" />
      <AddTodo addTodo={addTodo} />
      <Todo todos={todos} onDelete={onDelete} />
      <Footer />
    </>
  );
}

export default App;
