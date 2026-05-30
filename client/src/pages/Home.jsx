import 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="jumbotron bg-light p-5 rounded text-center">
      <h1>Welcome to Banking System</h1>
      <p>Secure, Fast, Reliable Banking</p>
      <Link to="/register" className="btn btn-primary btn-lg">Open an Account</Link>
    </div>
  );
};

export default Home;