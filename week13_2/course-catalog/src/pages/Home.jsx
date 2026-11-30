
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-page">
      <h1>Welcome to Course Catalog!</h1>

      <p>
        Discover interesting courses and explore
        your learning opportunities.
      </p>

      <div className="home-links">
        <Link to="/courses">Explore Courses</Link>
        <Link to="/about">About Us</Link>
      </div>
    </div>
  );
}

export default Home;
