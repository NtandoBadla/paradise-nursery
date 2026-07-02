import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  return (
    <div className="landing-page">
      <div className="overlay">
        <h1>Paradise Nursery</h1>

        <p>
          Welcome to Paradise Nursery, your one-stop destination for beautiful
          indoor and outdoor plants. Discover a wide variety of houseplants to
          brighten your home and improve your living space.
        </p>

        <Link to="/products">
          <button className="start-btn">Get Started</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;