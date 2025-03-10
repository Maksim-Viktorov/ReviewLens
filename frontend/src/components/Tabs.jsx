import { useState } from 'react';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';

import '../styles/Tabs.css';
import "bootstrap/dist/css/bootstrap.min.css";

function SustainabilityTabs() {
  const [key, setKey] = useState('one');
    return (
      <Container>
        <Row>
          <Tabs
            activeKey={key}
            onSelect={(k) => setKey(k)}
            id="sustainability-tabs"
            className="mb-3"
          >
            <Tab eventKey="one" title="One">
              Tab content for One
            </Tab>
            <Tab eventKey="two" title="Two">
              Tab content for Two
            </Tab>
            <Tab eventKey="three" title="Three">
              Tab content for Three
            </Tab>
          </Tabs>
        </Row>
      </Container>
    );
  }

export default SustainabilityTabs;