import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, Opacity, X } from "lucide-react";
import {motion , AnimatePresence} from "motion/react"
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <nav className="bg-slate-950 text-gray-300 flex justify-between px-8 py-4 border-b border-slate-800 items-center">
        <h1 className="text-violet-400 font-bold text-2xl">COLLABSPACE</h1>

        <button onClick={() => (setIsOpen(!isOpen))} className="md:hidden">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className="items-center gap-6 hidden md:flex">
          <Link
            to="/"
            className="hover:text-violet-400 transition-colors duration-300 "
          >
            Home
          </Link>
          <Link
            to="/explore"
            className="hover:text-violet-400 transition-colors duration-300 "
          >
            Explore Projects
          </Link>
          <Link
            to="/dashboard"
            className="hover:text-violet-400 transition-colors duration-300 "
          >
            Dashboard
          </Link>
        </div>

        <button className="bg-violet-600 hover:bg-purple-700 rounded-lg px-5 py-2 transition-colors duration-300 hidden md:block">
          Login
        </button>
      </nav>
      <AnimatePresence>
      {isOpen && (
        <motion.div initial={{opacity : 0 , y : -20}} animate = {{opacity : 1 , y : 0}} exit={{opacity : 0 , y : -20}}transition={{duration : 0.3}} className="flex flex-col gap-4 p-4 md:hidden bg-slate-900">
          <Link
            to="/"
            onClick= {() => (setIsOpen(false))}
            className="hover:text-violet-400 transition-colors duration-300 "
          >
            Home
          </Link>
          <Link
            to="/explore"
            onClick = {() => (setIsOpen(false))}
            className="hover:text-violet-400 transition-colors duration-300 "
          >
            Explore Projects
          </Link>
          <Link
            to="/dashboard"
            onClick = {() => (setIsOpen(false))}
            className="hover:text-violet-400 transition-colors duration-300 "
          >
            Dashboard
          </Link>
        </motion.div>
      )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
