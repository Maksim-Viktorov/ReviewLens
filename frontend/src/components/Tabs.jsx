import { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';

import '../styles/Tabs.css';

function SustainabilityTabs() {
  const [key, setKey] = useState('one');
  return (
    <Container>
      <Row>
        <div className="tabs">
          <div className={`tab ${key === 'one' ? 'active' : ''}`} onClick={() => setKey('one')}>
            One
          </div>
          <div className={`tab ${key === 'two' ? 'active' : ''}`} onClick={() => setKey('two')}>
            Two
          </div>
          <div className={`tab ${key === 'three' ? 'active' : ''}`} onClick={() => setKey('three')}>
            Three
          </div>
        </div>
        <div className="tab-content">
          {key === 'one' && <div>Tab content for One</div>}
          {key === 'two' && <div>Tab content for Two</div>}
          {key === 'three' && <div>Tab content for Three</div>}
        </div>
      </Row>
    </Container>
  );
}

export default SustainabilityTabs;