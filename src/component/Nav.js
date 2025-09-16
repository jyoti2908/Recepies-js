import { Link } from "react-router-dom";
import { FaCookieBite } from 'react-icons/fa';
import { BiSolidLogInCircle } from 'react-icons/bi';

function Nav() {
  return (
    <div className="header">
      <div className="navLogo">
        <FaCookieBite/>
        </div> 
      <div className="nav-links">
        <Link to="/">HOME</Link>
        <Link to="/about">ABOUT</Link>
        <Link to="/contact">CONTACT US</Link>
        <Link to="/blog">BLOG</Link>
        <Link to="/recipes">RECIPES</Link>
      </div>
      <div className="login">
        <Link to="/login">LOGIN</Link>
        <BiSolidLogInCircle />
      </div>
    </div>
  );
}

export default Nav;
