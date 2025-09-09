import { Link } from "react-router-dom";

function Nav() {
  return (
    <div className="header">
      <div className="nav-links">
        <Link to="/">HOME</Link>
        <Link to = "/about">ABOUT</Link>
        <Link to="/contact">CONTACT US</Link>
        <Link to="/blog">BLOG</Link>
        <Link to ="recepies">RECEPIES</Link>
      </div>
      <div className="login">
        <a href="#">LOGIN</a>
      </div>
      <div className="img">
        <img className="loginImg" src="login.png" alt="logo" />
      </div>
    </div>
  );
}

export default Nav;
