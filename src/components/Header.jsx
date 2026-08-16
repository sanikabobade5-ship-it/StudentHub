import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

function Header() {
    const location = useLocation();

    const getUnreadNotificationCount = () => {
        const saved = localStorage.getItem("campusNotifications");

        if (!saved) {
            return 0;
        }

        try {
            const notifications = JSON.parse(saved);

            return notifications.filter(
                (notification) => !notification.read
            ).length;

        } catch (error) {
            return 0;
        }
    };


    const [notificationCount, setNotificationCount] = useState(
        getUnreadNotificationCount()
    );


    const [menuOpen, setMenuOpen] = useState(false);


    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem("darkMode") === "true";
    });


    // UPDATE NOTIFICATION COUNT
    useEffect(() => {

        const updateNotificationCount = () => {
            setNotificationCount(
                getUnreadNotificationCount()
            );
        };


        // Initial update
        updateNotificationCount();


        // Listen for notification changes
        window.addEventListener(
            "notificationsUpdated",
            updateNotificationCount
        );


        // Listen when localStorage changes
        window.addEventListener(
            "storage",
            updateNotificationCount
        );


        return () => {

            window.removeEventListener(
                "notificationsUpdated",
                updateNotificationCount
            );

            window.removeEventListener(
                "storage",
                updateNotificationCount
            );

        };

    }, [location.pathname]);


    // DARK MODE
    useEffect(() => {

        if (darkMode) {
            document.body.classList.add("dark-mode");
        } else {
            document.body.classList.remove("dark-mode");
        }

        localStorage.setItem(
            "darkMode",
            darkMode
        );

    }, [darkMode]);


    const closeMenu = () => {
        setMenuOpen(false);
    };


    const toggleTheme = () => {
        setDarkMode(!darkMode);
    };


    return (
        <header className="site-header">

            <div className="header-container">


                {/* LOGO */}

                <Link
                    to="/"
                    className="logo"
                    onClick={closeMenu}
                >

                    <span className="logo-icon">
                        🎓
                    </span>

                    Campus<span>Connect</span>

                </Link>



                {/* NAVIGATION */}

                <nav
                    className={`main-nav ${
                        menuOpen ? "nav-open" : ""
                    }`}
                >

                    <Link
                        to="/"
                        onClick={closeMenu}
                    >
                        Home
                    </Link>


                    <Link
                        to="/dashboard"
                        onClick={closeMenu}
                    >
                        Dashboard
                    </Link>


                    <Link
                        to="/about"
                        onClick={closeMenu}
                    >
                        About Us
                    </Link>


                    <Link
                        to="/contact"
                        onClick={closeMenu}
                    >
                        Contact Us
                    </Link>


                    <Link
                        to="/login"
                        onClick={closeMenu}
                    >
                        Login
                    </Link>


                    <Link
                        to="/signup"
                        onClick={closeMenu}
                    >
                        Sign Up
                    </Link>

                </nav>



                {/* DESKTOP BUTTONS */}

                <div className="header-actions">


                    {/* THEME BUTTON */}

                    <button
                        className="theme-toggle"
                        onClick={toggleTheme}
                        title="Toggle Theme"
                    >
                        {darkMode
                            ? "☀️"
                            : "🌙"}
                    </button>



                    {/* NOTIFICATION BELL */}

                    <Link
                        to="/notifications"
                        className="notification-header-btn"
                        title="Notifications"
                    >

                        🔔


                        {notificationCount > 0 && (

                            <span className="notification-badge">

                                {notificationCount > 99
                                    ? "99+"
                                    : notificationCount}

                            </span>

                        )}

                    </Link>



                    {/* LOGIN */}

                    <Link
                        to="/login"
                        className="nav-login"
                    >
                        Login
                    </Link>



                    {/* SIGN UP */}

                    <Link
                        to="/signup"
                        className="nav-signup"
                    >
                        Sign Up
                    </Link>

                </div>



                {/* MOBILE BUTTONS */}

                <div className="mobile-header-actions">


                    {/* MOBILE THEME */}

                    <button
                        className="theme-toggle"
                        onClick={toggleTheme}
                        title="Toggle Theme"
                    >

                        {darkMode
                            ? "☀️"
                            : "🌙"}

                    </button>



                    {/* MOBILE MENU */}

                    <button
                        className="menu-toggle"
                        onClick={() =>
                            setMenuOpen(!menuOpen)
                        }
                        aria-label="Toggle navigation"
                    >

                        {menuOpen
                            ? "✕"
                            : "☰"}

                    </button>

                </div>

            </div>

        </header>
    );
}

export default Header;