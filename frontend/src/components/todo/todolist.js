import React, { useEffect, useState, useContext } from "react";
import { getTodos, createTodo, deleteTodo, updateTodo } from "../../api/todoApi";
import { AuthContext } from "../context/authcontext";

const TodoList = () => {
    const [todos, setTodos] = useState([]);
    const [text, setText] = useState("");
    const { user } = useContext(AuthContext);

    useEffect(() => {
        if (user) {
            fetchTodos();
        }
    }, [user]);

    const fetchTodos = async () => {
        try {
            const data = await getTodos();
            setTodos(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!text) return;
        try {
            const newTodo = await createTodo({ text });
            setTodos([...todos, newTodo]);
            setText("");
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteTodo(id);
            setTodos(todos.filter(t => t._id !== id));
        } catch (error) {
            console.error(error);
        }
    };

    const handleToggle = async (todo) => {
        try {
            const updated = await updateTodo(todo._id, { completed: !todo.completed });
            setTodos(todos.map(t => (t._id === todo._id ? updated : t)));
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="max-w-xl mx-auto mt-10">
            <h1 className="text-2xl font-bold mb-4">Your Todos</h1>
            <form onSubmit={handleAdd} className="flex mb-4">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Enter a new task..."
                    className="flex-grow shadow appearance-none border rounded-l py-2 px-3 text-gray-700"
                />
                <button type="submit" className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-r">Add</button>
            </form>
            <div className="bg-white shadow-md rounded">
                {todos.length === 0 ? <p className="p-4 text-center text-gray-500">No tasks remaining!</p> : null}
                {todos.map(todo => (
                    <div key={todo._id} className="flex justify-between items-center p-4 border-b">
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                checked={todo.completed}
                                onChange={() => handleToggle(todo)}
                                className="mr-3 w-5 h-5 rounded"
                            />
                            <span className={`text-lg ${todo.completed ? "line-through text-gray-400" : "text-gray-800"}`}>
                                {todo.text}
                            </span>
                        </div>
                        <button
                            onClick={() => handleDelete(todo._id)}
                            className="bg-red-500 hover:bg-red-700 text-white py-1 px-3 rounded text-sm"
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TodoList;
