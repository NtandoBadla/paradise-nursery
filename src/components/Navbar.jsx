import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const cartItems = useSelector((state) => state.cart.items);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <h2>🌿 Paradise Nursery</h2>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/products">Plants</Link>
        </li>

        <li>
          <Link to="/cart">
            🛒 Cart ({totalItems})
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;