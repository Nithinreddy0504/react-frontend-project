import React, { useState, useEffect, useContext } from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import { auth } from "../../firebase";
import { signOut } from "firebase/auth";
import { toast } from "react-toastify";

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("menu");
  const { getTotalCartAmount, food_list } = useContext(StoreContext);
  const [user, setUser] = useState(null);
  const [dropdown, setDropdown] = useState(false);
  const [showMenu, setShowMenu] = useState(false); // mobile menu
  const [scrollDir, setScrollDir] = useState("show");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  // Track scroll direction
  useEffect(() => {
    let lastScrollY = window.scrollY;
    const updateScrollDir = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 50) {
        setScrollDir("hide");
      } else {
        setScrollDir("show");
      }
      lastScrollY = window.scrollY;
    };
    window.addEventListener("scroll", updateScrollDir);
    return () => window.removeEventListener("scroll", updateScrollDir);
  }, []);

  // Firebase auth listener
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    toast.success("Logged out successfully!");
    setDropdown(false);
  };

  return (
    <div className={`navbar ${scrollDir}`}>
      <Link to="/">
        <img src={assets.logo} alt="" className="logo" />
      </Link>

      {/* Hamburger icon for mobile */}
      <div className="hamburger" onClick={() => setShowMenu((prev) => !prev)}>
        ☰
      </div>

      {/* Nav links */}
      <ul className={`navbar-menu ${showMenu ? "open" : ""}`}>
        <a
          href="#header"
          onClick={() => {
            setMenu("home");
            setShowMenu(false);
          }}
          className={menu === "home" ? "active" : ""}
        >
          home
        </a>
        <a
          href="#explore-menu"
          onClick={() => {
            setMenu("menu");
            setShowMenu(false);
          }}
          className={menu === "menu" ? "active" : ""}
        >
          menu
        </a>
        <a
          href="#app-download"
          onClick={() => {
            setMenu("mobile-app");
            setShowMenu(false);
          }}
          className={menu === "mobile-app" ? "active" : ""}
        >
          mobile-app
        </a>
        <a
          href="#footer"
          onClick={() => {
            setMenu("contact-us");
            setShowMenu(false);
          }}
          className={menu === "contact-us" ? "active" : ""}
        >
          contact us
        </a>
      </ul>

      {/* Right section */}
      <div className="navbar-right">
        {/* Search box */}
        <div className="navbar-search">
          <input
            type="text"
            placeholder="Search food..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && searchQuery.trim()) {
                navigate(`/search?query=${searchQuery}`);
                setSearchQuery("");
                setShowMenu(false);
              }
            }}
          />
          <img
            src={assets.search_icon}
            alt="search"
            className="search-icon"
            onClick={() => {
              if (searchQuery.trim()) {
                navigate(`/search?query=${searchQuery}`);
                setSearchQuery("");
                setShowMenu(false);
              }
            }}
          />

          {/* Suggestions */}
          {searchQuery && (
            <div className="search-suggestions">
              {food_list
                .filter((item) =>
                  item.name.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .slice(0, 5)
                .map((item) => (
                  <p
                    key={item._id}
                    onClick={() => {
                      navigate(`/search?query=${item.name}`);
                      setSearchQuery("");
                      setShowMenu(false);
                    }}
                  >
                    {item.name}
                  </p>
                ))}
            </div>
          )}
        </div>

        <div className="navbar-search-icon">
          <Link to="/cart">
            <img src={assets.basket_icon} alt="cart" />
          </Link>
          <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
        </div>

        {!user ? (
          <button onClick={() => setShowLogin(true)}>Sign in</button>
        ) : (
          <div className="user-dropdown">
            <button onClick={() => setDropdown((prev) => !prev)}>
              <span className="welcome-text">Welcome,</span>
              <span className="username-text">
                {user.displayName || user.email.split("@")[0]}
              </span>
            </button>
            {dropdown && (
              <div className="dropdown-menu">
                <p onClick={handleLogout}>Logout</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
