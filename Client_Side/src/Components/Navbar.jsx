import { Link, useLocation, useNavigate } from "react-router-dom";


const Navbar = () => {
  let location = useLocation();
  let navigate = useNavigate();

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem('token'); // Token delete
    navigate("/login"); 
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">iNotebook</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className={`nav-link ${location.pathname === "/" ? "active" : ""}`} to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${location.pathname === "/about" ? "active" : ""}`} to="/about">About</Link>
            </li>
            
          </ul>

          {/* Conditional Rendering logic yahan hai */}
          {!localStorage.getItem('token') ? (
            <form className="d-flex">
              <Link className={`nav-link ${location.pathname === "/login" ? "active" : ""}`} to="/login">Login</Link>
              <Link className={`nav-link ${location.pathname === "/signup" ? "active" : ""}`} to="/signup">Signup</Link>
            </form>
          ) : (
            <button onClick={handleLogout} className="btn btn-danger mx-1">Logout</button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;