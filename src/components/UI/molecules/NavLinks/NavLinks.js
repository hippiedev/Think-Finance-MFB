import { NavLink } from "react-router-dom"

const NavLinks = () => {
    return (
        <ul>
            <NavLink to="/"><li>Home</li></NavLink>
            <NavLink to="/loans"><li>Loans</li></NavLink>
            <NavLink to="/about-us"><li>About Us</li></NavLink>
        </ul>
    )
}

export default NavLinks