import React from "react";
import { Outlet, Link } from "react-router-dom";

const Layout = () => {
    return (
        <div className="app-container">
            <nav className="sidebar">
                <h2>Menu</h2>
                <ul>
                    <li>
                        <Link className="sidebar-button" to="/">Home</Link>
                    </li>
                    <li>
                        <Link className="sidebar-button" to="/teams">Teams</Link>
                    </li>
                    <li>
                        <Link className="sidebar-button" to="/events">Events</Link>
                    </li>
                    {/* Add more sidebar links as needed */}
                </ul>
            </nav>

            <div className="main-content">
                {/* The Outlet renders the current route's component */}
                <Outlet />
            </div>
        </div>
    );
};

export default Layout;