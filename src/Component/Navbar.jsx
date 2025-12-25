import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          Movie Manager
        </NavLink>

        <div className="navbar-nav">
          <NavLink
            className="nav-link"
            to="/"
          >
            Add Movie
          </NavLink>

          <NavLink
            className="nav-link"
            to="/movies"
          >
            Movie List
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
