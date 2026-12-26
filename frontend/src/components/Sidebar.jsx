
function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="logo">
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
      </div>

    </aside>
  );
}

export default Sidebar;
