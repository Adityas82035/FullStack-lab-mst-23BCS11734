import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

export default function App() {
  const navLinkClass = ({ isActive }) =>
    `px-6 py-3 rounded-lg font-semibold transition-colors duration-300 text-lg ${
      isActive
        ? "bg-yellow-400 text-gray-900"
        : "text-gray-300 hover:bg-yellow-500 hover:text-gray-900"
    }`;

  return (
    <Router>
      {/* Navbar */}
      <nav className="bg-gray-900 p-4 shadow-md flex justify-center gap-6">
        <NavLink to="/" className={navLinkClass}>
          Home
        </NavLink>
        <NavLink to="/about" className={navLinkClass}>
          About
        </NavLink>
        <NavLink to="/contact" className={navLinkClass}>
          Contact
        </NavLink>
      </nav>

      {/* Page Content */}
      <div className="bg-gray-950 min-h-screen text-gray-200 px-4 md:px-16 lg:px-32 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}
