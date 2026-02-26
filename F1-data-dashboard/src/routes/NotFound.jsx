import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
    return (
        <main style={{ padding: "1rem" }}>
            <p>There's nothing here!</p>
            <Link style={{ color: "white" }} to="/" className="home">
                Back to Home
            </Link>
        </main>
    );
}

export default NotFound;