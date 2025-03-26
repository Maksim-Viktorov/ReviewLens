import { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import SustainabilityScore	 from './SustainabilityScore';
import IndividualScore from './IndividualScore';

import '../styles/Tabs.css';

const SustainabilityTabs =({overallScore, energyEfficiencyScore, energyConsumptionScore, otherScore}) =>{
  const [key, setKey] = useState('one');
  return (
    <Container>
      <Row>
        <div className="tabs">
          <div className={`tab ${key === 'one' ? 'active' : ''}`} onClick={() => setKey('one')}>
            Rating
          </div>
          <div className={`tab ${key === 'two' ? 'active' : ''}`} onClick={() => setKey('two')}>
            All Scores
          </div>
          <div className={`tab ${key === 'three' ? 'active' : ''}`} onClick={() => setKey('three')}>
            Explanation
          </div>
        </div>
        {/* the contents of the tabs is below */}
        <div className="tab-content">
          {key === 'one' && <SustainabilityScore score ={overallScore}/>}

          {key === 'two' && <div>
            <div className='energyEfficiency'>
              <div>
                Energy Efficiency
              </div>
              <IndividualScore score ={energyEfficiencyScore}/>
            </div>
            <div className='energyConsumption'>
              <div>
                Energy Consumption
              </div>
              <IndividualScore score = {energyConsumptionScore}/>
            </div>
            <div className='other'>
              <div>
                Other
              </div>
              <IndividualScore score = {otherScore}/>
            </div>
            </div>}

          {key === 'three' && <div>Our sustainability scores are calculated based on energy efficiency, consumption, and other environmental factors.</div>}
        </div>
      </Row>
    </Container>
  );
}

export default SustainabilityTabs;