import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <nav style={{ padding: "10px", backgroundColor: "#eee" }}>
      <h1>Mi Tienda React</h1>
      <ul style={{ listStyle: "none", display: "flex", gap: "20px" }}>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/category/remeras">Remeras</Link></li>
        <li><Link to="/category/zapatillas">Zapatillas</Link></li>
        <li><Link to="/category/pantalones">Pantalones</Link></li>
      </ul>
    </nav>
  );
};

export default NavBar;

