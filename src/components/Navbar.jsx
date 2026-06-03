// src/components/Navbar.jsx
import { UserButton, SignedIn, SignedOut, SignInButton } from "@clerk/clerk-react";
import { Link } from "react-router-dom"; // if you’re using React Router

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between bg-blue-600 text-white px-6 py-3 shadow-md">
      {/* Left side – logo or site name */}
      <div className="text-2xl font-semibold">
        <Link to="/">Job Portal</Link>
      </div>

      {/* Center – navigation links */}
      <div className="space-x-6 hidden md:flex">
        <Link to="/jobs" className="hover:text-gray-200">Jobs</Link>
        <Link to="/about" className="hover:text-gray-200">About</Link>
        <Link to="/contact" className="hover:text-gray-200">Contact</Link>
      </div>

      {/* Right side – Auth buttons */}
      <div>
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
        <SignedOut>
          <SignInButton mode="modal">
            <button className="bg-white text-blue-600 px-4 py-2 rounded-md hover:bg-gray-100">
              Sign In
            </button>
          </SignInButton>
        </SignedOut>
      </div>
    </nav>
  );
};

export default Navbar;
