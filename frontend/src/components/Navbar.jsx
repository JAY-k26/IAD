import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "30px",
        padding: "20px",
        borderBottom: "1px solid #333",
        marginBottom: "20px"
      }}
    >
      <Link to="/">Dashboard</Link>

      <Link to="/alerts">Alerts</Link>

      <Link to="/users">Users</Link>

      <Link to="/investigation">Investigation</Link>
    </nav>
  );
}

export default Navbar;