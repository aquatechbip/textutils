import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';

export default function Navbar(props) {
  const textClass = props.mode === 'dark' ? 'light' : 'dark';
  const location = useLocation();

  return (
    <div>
      <nav
        className={`navbar navbar-expand-lg bg-${props.mode}`}
        data-bs-theme={`${props.mode}`}
      >
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            {props.title}
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link
                  className={`nav-link ${location.pathname === '#' ? 'active' : ''}`}
                  aria-current={location.pathname === '#' ? 'page' : undefined}
                  to="#"
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
                  to="/about"
                >
                  {props.aboutUs}
                </Link>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Dropdown
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <a className="dropdown-item" href="#">
                      Action
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Another action
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Something else here
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item">
                <a href="#" className="nav-link disabled">
                  Disabled
                </a>
              </li>
            </ul>

            <div className="d-flex align-items-center">
              <span className={`me-2 text-${textClass}`}>Themes:</span>
              {props.paletteOptions?.map((palette) => (
                <button
                  key={palette.id}
                  type="button"
                  onClick={() => props.onPaletteChange(palette.id)}
                  className="border-0 rounded-circle me-2"
                  style={{
                    width: '24px',
                    height: '24px',
                    backgroundColor: palette.color,
                    outline:
                      props.activePalette === palette.id
                        ? '2px solid #fff'
                        : '1px solid #dee2e6',
                    cursor: 'pointer',
                  }}
                  aria-pressed={props.activePalette === palette.id}
                  aria-label={`${palette.label} theme`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}

//Default Props Set
Navbar.propTypes = {
  title: PropTypes.string,
  aboutUs: PropTypes.string,
  mode: PropTypes.string,
  paletteOptions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      color: PropTypes.string.isRequired,
    })
  ),
  activePalette: PropTypes.string,
  onPaletteChange: PropTypes.func,
};

Navbar.defaultProps = {
  title: 'title here',
  aboutUs: 'about here',
  paletteOptions: [],
};
