import { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { HiHome } from "react-icons/hi2";
import { RiAdminFill } from "react-icons/ri";
import { PiStudentBold } from "react-icons/pi";
import { BsFillChatTextFill } from "react-icons/bs";
import LOGO from '../assets/logo_transparent.png';

import './Layout.css';

const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      {/* Hamburger icon to toggle the menu */}
      <div className="hamburger" onClick={toggleMenu}>
        ☰
      </div>

      {/* Sidebar menu that slides in from the left */}
      <nav className={`sidebar ${isMenuOpen ? 'open' : ''}`}>
      <div>
  <p className='menu_header'>Students' Portal</p>
  <p className='menu_header_mini'>2024</p>
</div>

        <img src={LOGO} alt="logo" className="Logo_Layout" />
        <ul>
          <li><Link to="/" onClick={toggleMenu}><HiHome /> Home</Link></li>
          <li><Link to="/Admin" onClick={toggleMenu}><RiAdminFill /> Admin</Link></li>
          <li><Link to="/Students" onClick={toggleMenu}><PiStudentBold /> Students</Link></li>
          <li><Link to="/Accomodation" onClick={toggleMenu}>< BsFillChatTextFill  /> Accomodation</Link></li>
          <li><Link to="/Contact" onClick={toggleMenu}>< BsFillChatTextFill  /> Contact</Link></li>
        </ul>
      </nav>

      <Outlet />
    </>
  );
};

export default Layout;
