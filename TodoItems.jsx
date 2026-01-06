import React from "react";

export default function TodoItems({ todo, onDelete }) {
    return (
        <div className="border rounded p-3 my-2">
            <h5>{todo.title}</h5>
            <p>{todo.description}</p>
            <button
                className="btn btn-sm btn-danger"
                onClick={() => onDelete(todo)}
            >
                Delete
            </button>
        </div>
    );
}

