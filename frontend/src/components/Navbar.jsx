 import "./Navbar.css";
 function Navbar() {
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userId");

        window.location.href = "/login";
    };

    return (
        <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "15px",
                borderBottom: "1px solid #ccc",
            }}
        >
            <nav className="navbar">
                <h2 className="logo">
                    Social App
                </h2>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </nav>
        </div>
    );
}

export default Navbar;