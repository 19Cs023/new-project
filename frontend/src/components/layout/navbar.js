import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/authcontext";

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const onLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="bg-blue-600 p-4 shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-white text-xl font-bold">Todo App</Link>
                <div>
                    {user ? (
                        <>
                            <span className="text-white mr-4">Welcome, {user.name}</span>
                            <button onClick={onLogout} className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-white mr-4 hover:underline">Login</Link>
                            <Link to="/register" className="bg-white text-blue-600 font-bold py-1 px-3 rounded hover:bg-gray-200">Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
