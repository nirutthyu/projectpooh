import LiquidEther from './LiquidEther';
import Container from './Container'


export default function App(){

return(
<div >
<Container/>
<div style={{ width: '100%', height: 600, position: 'fixed' }}>
  <LiquidEther
    colors={[ '#9a7fe5ff', '#5b98e3ff', '#a67fe4ff' ]}
    mouseForce={20}
    cursorSize={100}
    isViscous={false}
    viscous={30}
    iterationsViscous={32}
    iterationsPoisson={32}
    resolution={0.5}
    isBounce={false}
    autoDemo={true}
    autoSpeed={0.5}
    autoIntensity={2.2}
    takeoverDuration={0.25}
    autoResumeDelay={3000}
    autoRampDuration={0.6}
  />
</div>

</div>
)
}