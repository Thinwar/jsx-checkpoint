import { Card, Container } from 'react-bootstrap';
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';
import './App.css';

const firstName = 'Warren';

function App() {
  const hasName = firstName && firstName.trim().length > 0;

  return (
    <main className="app-shell">
      <Container className="py-5 d-flex flex-column align-items-center">
        <Card className="product-card">
          <Card.Body>
            <Image />
            <Name />
            <Price />
            <Description />
          </Card.Body>
        </Card>

        <p className="greeting-text">
          {hasName ? `Hello, ${firstName}!` : 'Hello, there!'}
        </p>

        {hasName && (
          <img
            className="welcome-image"
            src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=500&q=80"
            alt="Warm welcome"
          />
        )}
      </Container>
    </main>
  );
}

export default App;
