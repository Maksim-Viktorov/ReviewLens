import GuageChart from 'react-gauge-chart'

const SentimentalWheel = ({percentage}) => {
    return (
        <GuageChart id="gauge-chart5"
  nrOfLevels={420}
  arcsLength={[0.25,0.25,0.25, 0.25]}
  colors={['#EA4228', '#FFA500', '#F5CD19', '#5BE12C']}
  percent={percentage}
  arcPadding={0.02}/>
    );
}
export default SentimentalWheel;