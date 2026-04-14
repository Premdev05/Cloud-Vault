import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex items-baseline justify-between p-2 bg-white shadow-md mt-0">
      <h1 className="text-5xl  text-indigo-600">Cloud-Vault</h1>
      <ul className="flex space-x-4 text-xl mr-3">
        
        <li>
          <Link to="/" className="text-gray-800 hover:text-indigo-600">
            Home
          </Link>
        </li>

        <li>
          <Link to="/signin" className="text-gray-800 hover:text-indigo-600">
            SignIn
          </Link>
        </li>

        <li>
          <Link to="/signup" className="text-gray-800 hover:text-indigo-600">
            SignUp
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
