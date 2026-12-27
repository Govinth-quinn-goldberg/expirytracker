
function Sidebar({activePage,onNavigate}) {
  return (
    <aside className="sidebar">

        <nav>
            <p className="nav-heading">MENU</p>

            <button className={`nav-link ${activePage === "dashboard" ? "active" : ""}`}onClick={() => onNavigate("dashboard")}>
                Dashboard
            </button>

            <button className={`nav-link ${activePage === "documents" ? "active" : ""}`}onClick={() => onNavigate("documents")}>
                My Documents
            </button>

            <button className={`nav-link ${activePage === "calendar" ? "active" : ""}`}onClick={() => onNavigate("calendar")}>
                Expiry Calendar
            </button>
        </nav>

      {/* <div className="logo">
        <h2>ExpiryTrack</h2>
      </div>

      <nav>
        <p className="nav-heading">MENU</p>

        <a href="#" className="nav-link active">
          Dashboard
        </a>

        <a href="#" className="nav-link">
          My Documents
        </a>

        <a href="#" className="nav-link">
          Expiry Timeline
        </a>
      </nav>

      <div className="sidebar-bottom">
        <p>Document Management</p>
      </div> */}

    </aside>
  );
}

export default Sidebar;
