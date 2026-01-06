import React from "react";
import TodoItems from "./TodoItems";

export default function Todo({ todos, onDelete }) {
    return (
        <div className="container">
            <h3 className="text-center my-3">TODO LIST</h3>

            {todos.length === 0 ? (
                <p className="text-center">No Todos to display</p>
            ) : (
                todos.map((todo) => (
                    <TodoItems key={todo.sno} todo={todo} onDelete={onDelete} />
                ))
            )}
        </div>
    );
}
