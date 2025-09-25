import { Link, useLocation } from 'react-router-dom';

import { useState } from 'react';

function Navbar() {
    const location = useLocation();
    const [dropdownOpen, setDropdownOpen] = useState(false);

    // Abrir el menú al hacer hover o click
    const openDropdown = () => setDropdownOpen(true);
    const closeDropdown = () => setDropdownOpen(false);
    const toggleDropdown = () => setDropdownOpen((open) => !open);

    return (
        <nav className="navbar" style={{ width: '100vw', minHeight: 80, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="navbar-brand">
                <Link to="/" className="navbar-item">
                    <h2 style={{ margin: 0, padding: 0 }}>Web II</h2>
                </Link>
            </div>
            <ul className="navbar-nav" style={{ position: 'relative' }}>
                <li className={`nav-item ${location.pathname === "/" ? "active" : ""}`}>
                    <Link to="/" className="nav-link">Home</Link>
                </li>
                <li
                    className="nav-item dropdown"
                    style={{ position: 'relative' }}
                    onMouseEnter={openDropdown}
                    onMouseLeave={closeDropdown}
                >
                    <button
                        className="nav-link"
                        style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontWeight: 500 }}
                        onClick={toggleDropdown}
                        aria-haspopup="true"
                        aria-expanded={dropdownOpen}
                    >
                        Opciones &#9662;
                    </button>
                    {dropdownOpen && (
                        <ul className="dropdown-menu" style={{
                            position: 'absolute',
                            top: '100%',
                            left: 0,
                            background: 'white',
                            boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
                            borderRadius: 8,
                            minWidth: 180,
                            zIndex: 200,
                            padding: '10px 0',
                            margin: 0
                        }}>
                            <li>
                                <Link
                                    to="/users"
                                    className="dropdown-item"
                                    style={{ display: 'block', padding: '10px 24px', color: '#007bff', textDecoration: 'none' }}
                                    onClick={() => {
                                        closeDropdown();
                                    }}
                                >Usuarios</Link>
                            </li>
                            <li>
                                <Link
                                    to="/cargos"
                                    className="dropdown-item"
                                    style={{ display: 'block', padding: '10px 24px', color: '#007bff', textDecoration: 'none' }}
                                    onClick={() => {
                                        closeDropdown();
                                    }}
                                >Cargos</Link>
                            </li>
                            <li>
                                <Link
                                    to="/cargos-usuarios"
                                    className="dropdown-item"
                                    style={{ display: 'block', padding: '10px 24px', color: '#007bff', textDecoration: 'none' }}
                                    onClick={() => {
                                        closeDropdown();
                                    }}
                                >Cargos Usuarios</Link>
                            </li>
                            <li>
                                <Link
                                    to="/horarios"
                                    className="dropdown-item"
                                    style={{ display: 'block', padding: '10px 24px', color: '#007bff', textDecoration: 'none' }}
                                    onClick={() => {
                                        closeDropdown();
                                    }}
                                >Horarios</Link>
                            </li>
                            <li>
                                <Link
                                    to="/tickeos"
                                    className="dropdown-item"
                                    style={{ display: 'block', padding: '10px 24px', color: '#007bff', textDecoration: 'none' }}
                                    onClick={() => {
                                        closeDropdown();
                                    }}
                                >Tickeos</Link>
                            </li>
                            <li>
                                <Link
                                    to="/reportes"
                                    className="dropdown-item"
                                    style={{ display: 'block', padding: '10px 24px', color: '#007bff', textDecoration: 'none' }}
                                    onClick={() => {
                                        closeDropdown();
                                    }}
                                >Reportes</Link>
                            </li>
                        </ul>
                    )}
                </li>
                <li className={`nav-item ${location.pathname === "/reportes" ? "active" : ""}`}>
                    <Link to="/reportes" className="nav-link">Reportes</Link>
                </li>
            </ul>
        </nav>
    );
}
export default Navbar;