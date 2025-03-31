import { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import SustainabilityScore	 from './SustainabilityScore';
import IndividualScore from './IndividualScore';
import InfoButton from './InfoButton';

import '../styles/Tabs.css';

const SustainabilityTabs =({overallScore, tdp, energyPoints, performancePoints}) =>{
  const [key, setKey] = useState('one');
  
  return (
    <div className ="tabsParentElement">
      <div className="tabsTitle">Sustainability Scores:</div>
      <Container>
        <Row>
          <div className="tabs">
            <div className={`tab ${key === 'one' ? 'active' : ''}`} onClick={() => setKey('one')}>
              Rating
            </div>
            <div className={`tab ${key === 'two' ? 'active' : ''}`} onClick={() => setKey('two')}>
              All Scores
            </div>
          </div>
          {/* the contents of the tabs is below */}
          <div className="tab-content">
            {key === 'one' && <div>
              <div className='infoButton'>
              <InfoButton informationText= {`This product has a sustainability score that ranks higher than ${overallScore}% of other CPUs. The higher the score, the more efficient the product and the more environmentally friendly it is.`}/>
              </div>
              <SustainabilityScore score ={overallScore}/>
              </div>}

            {key === 'two' && <div>
              
              <div className='tdp'>
                <div className={`infoButton ${'one'}`}>
                  <InfoButton informationText="The TDP score indicates how many Watts of power the CPU can generate and cool efficiently."/>
                </div>
                <div>
                  Thermal Design Power (Watts)
                </div>
                <IndividualScore score ={tdp}/>
              </div>
              <div className='energyBenchmark'>
              <div className={`infoButton ${'two'}`}>
                  <InfoButton informationText="The energy consumption benchmark is a measure of how efficiently energy is used within a CPU, the more efficient, the better."/>
                </div>
                <div>
                  Energy Consumption Benchmark
                </div>
                <IndividualScore score = {energyPoints}/>
              </div>
              <div className='performancePoints'>
              <div className={`infoButton ${'three'}`}>
                  <InfoButton informationText="The performance score measures how well a CPU runs, by measuring the number of tasks performed in a certain period of time."/>
                </div>
                <div>
                  Performance Points
                </div>
                <IndividualScore score = {performancePoints}/>
              </div>
              </div>}
          </div>
        </Row>
      </Container>
    </div>
  );
}

export default SustainabilityTabs;