function NavBar({ theme, onToggleTheme }) {
  const isDark = theme === "dark";
  return (
    <nav className="navbar">
      <span className="brand">Extensions Manager</span>
      <button
        className="theme-btn"
        onClick={onToggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      >
        <img src={isDark ? "./assets/icon-sun.svg" : "./assets/icon-moon.svg"} alt="" />
      </button>
    </nav>
  );
}

export default NavBar;
