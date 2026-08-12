import { Link } from 'react-router-dom';

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">

        <Link
          to="/"
          className="navbar-brand fw-bold"
        >
          React Practice
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="mainNavbar"
        >

          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link
                to="/"
                className="nav-link"
              >
                <i className="bi bi-house-door me-1"></i>
                Home
              </Link>
            </li>

            <li className="nav-item dropdown">

              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                <i className="bi bi-folder me-1"></i>
                Projects
              </a>

              <ul className="dropdown-menu dropdown-menu-end">

                <li>
                  <Link
                    className="dropdown-item"
                    to="/projects/counter"
                  >
                    Counter App
                  </Link>
                </li>

                <li>
                  <Link
                    className="dropdown-item"
                    to="/projects/todo"
                  >
                    Todo App
                  </Link>
                </li>

                <li>
                  <Link
                    className="dropdown-item"
                    to="/projects/users"
                  >
                    User Directory
                  </Link>
                </li>

                <li>
                  <Link
                    className="dropdown-item"
                    to="/projects/weather"
                  >
                    Weather Dashboard
                  </Link>
                </li>

                <li>
                  <Link
                    className="dropdown-item"
                    to="/projects/products"
                  >
                    Product Explorer
                  </Link>
                </li>

              </ul>

            </li>

          </ul>

        </div>

      </div>
    </nav>
  );
}

export default Header;