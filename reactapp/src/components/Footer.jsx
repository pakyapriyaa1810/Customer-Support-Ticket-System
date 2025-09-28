import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Customer Support Ticket System. All rights reserved.
      </p>
      <p>
        Built with React and Standard CSS for efficient support.
      </p>
    </footer>
  );
};

export default Footer;