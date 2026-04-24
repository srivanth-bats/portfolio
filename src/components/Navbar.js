import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <h2 className="logo">Srivanth</h2>
            <div>
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/projects">Projects</NavLink>
            </div>
        </nav>
    );
}

export default Navbar;