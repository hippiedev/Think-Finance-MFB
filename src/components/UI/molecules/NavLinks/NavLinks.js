import { NavLink } from "react-router-dom";

const NavLinks = () => {
  return (
    <ul>
      <NavLink to="/">
        <li>Home</li>
      </NavLink>
      <a href="https://tfmicrofinance.evolvecredit.io/auth/register">
        <li>Loans</li>
      </a>
      <a href="https://ibank.mybankone.com/thinkfinance">
        <li>Internet Banking</li>
      </a>
      <NavLink to="/about-us">
        <li>About Us</li>
      </NavLink>
    </ul>
  );
};

export default NavLinks;
