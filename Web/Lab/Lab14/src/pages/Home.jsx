import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <h2>Welcome to the Product Store</h2>
      <p>
        This app demonstrates React hooks (useState, useEffect), React Router
        and REST API integration. Products are loaded from a local Express API.
      </p>
      <p>
        <Link to="/products">Browse products</Link> or{' '}
        <Link to="/products/new">add a new product</Link>.
      </p>
    </div>
  );
}

export default Home;
