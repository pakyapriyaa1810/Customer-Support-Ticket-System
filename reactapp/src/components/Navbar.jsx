import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="relative">
      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-6">
        {links.map((link) => (
          <li key={link.name}>
            <a
              href={link.href}
              className="hover:text-white transition duration-200"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile Toggle */}
      <button
        className="md:hidden text-yellow-500"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      {open && (
        <ul className="absolute right-0 mt-2 bg-black shadow-lg rounded-lg py-2 px-6 flex flex-col gap-4 text-yellow-500 md:hidden">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="hover:text-white transition duration-200"
                onClick={() => setOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
