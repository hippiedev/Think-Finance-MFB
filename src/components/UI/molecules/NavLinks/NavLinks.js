import { NavLink } from "react-router-dom"

const NavLinks = () => {
    return (
        <ul>
            <NavLink to="/services"><li>Services</li></NavLink>
            <NavLink to="/about-us"><li>About Us</li></NavLink>
            <NavLink to="/contact-us"><li>Contact Us</li></NavLink>
            <NavLink to="/careers"><li>Careers</li></NavLink>
        </ul>
    )
}

export default NavLinks