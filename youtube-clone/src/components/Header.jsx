import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import search from "../assets/search.svg";
import logo from "../assets/Logo.svg";
import menu from "../assets/icon.svg";
import create from "../assets/create.svg";
import app from "../assets/apps.svg";
import Notifications from "../assets/notifications.svg";
import man from "../assets/Profile-pic.svg";
function Header({ onLogout }) {
  const [user, setUser] = useState(null);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    onLogout();
  };

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between bg-yt-bg-secondary px-4 py-2 border-b border-gray-800 h-16 shadow-lg">
      <div className="flex items-center gap-4">
        <button
          className="p-2 hover:bg-gray-700 rounded-full transition-colors text-yt-text"
          title="Menu"
        >
          <img src={menu} alt="" />
        </button>
        <Link
          to="/"
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <img src={logo} alt="" />
        </Link>
      </div>

      <div className="flex-1 flex justify-center mx-4">
        <div className="flex items-center w-full max-w-md bg-yt-bg rounded-full border border-gray-600 focus-within:border-yt-accent focus-within:border-2 transition-all">
          <input
            type="text"
            placeholder="Search"
            className="flex-1 bg-transparent px-4 py-2 outline-none placeholder-yt-text-tertiary text-yt-text"
          />
          <button
            className="p-2 hover:bg-gray-700 rounded-full transition-colors text-yt-text"
            title="Search"
          >
            <img src={search} alt="" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          className="p-2 hover:bg-gray-700 rounded-full transition-colors text-yt-text"
          title="Create"
        >
          <img src={create} alt="" />
        </button>
        <button
          className="p-2 hover:bg-gray-700 rounded-full transition-colors text-yt-text"
          title="Notifications"
        >
          <img src={app} alt="" />
        </button>
        <button
          className="p-2 hover:bg-gray-700 rounded-full transition-colors text-yt-text"
          title="Notifications"
        >
          <img src={Notifications} alt="" />
        </button>
        <div className="relative">
          <button
            className="p-2 hover:bg-gray-700 rounded-full transition-colors text-yt-text"
            title="Account"
            onClick={() => setShowMenu(!showMenu)}
          >
            <img src={man} alt="" />
          </button>
          {showMenu && (
            <div className="absolute right-0 top-full mt-2 bg-yt-bg-secondary rounded-lg border border-gray-700 shadow-xl min-w-48">
              <div className="px-4 py-3 border-b border-gray-700">
                <span className="text-sm text-yt-text-secondary">
                  {user?.email}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-3 hover:bg-gray-800 transition-colors text-yt-text text-sm"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
