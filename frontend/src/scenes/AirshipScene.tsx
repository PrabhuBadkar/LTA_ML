import { Canvas } from '@react-three/fiber'
import { OrbitControls, Grid, Environment } from '@react-three/drei'
import AirshipModel from '../components/AirshipModel'
import FlowVisualization from '../components/FlowVisualization'
import Streamlines from '../components/Streamlines'
import SmokeVisualization from '../components/SmokeVisualization'
import ControlPointMarkers from '../components/ControlPointMarkers'

interface ControlPoint {
  x: number;
  y: number;
  strength: number;
  active: boolean;
}

interface AirshipSceneProps {
  coordinateData?: Array<{ section: string; x_cm: number; y_cm: number }> | null;
  wireframe?: boolean;
  showGrid?: boolean;
  showAxes?: boolean;
  color?: string;
  opacity?: number;
  flowVelocity?: number;
  flowAngleOfAttack?: number;
  showFlowParticles?: boolean;
  showStreamlines?: boolean;
  showSmoke?: boolean;
  suctionPoint?: ControlPoint;
  ejectionPoint?: ControlPoint;
  showControlPoints?: boolean;
}

export default function AirshipScene({ 
  coordinateData,
  wireframe = false,
  showGrid = true,
  showAxes = true,
  color = '#3b82f6',
  opacity = 0.9,
  flowVelocity = 30,
  flowAngleOfAttack = 0,
  showFlowParticles = false,
  showStreamlines = false,
  showSmoke = false,
  suctionPoint,
  ejectionPoint,
  showControlPoints = false,
}: AirshipSceneProps) {
  return (
    <Canvas
      camera={{ position: [120, 60, 120], fov: 50 }}
      shadows
      className="bg-transparent"
    >
      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[50, 50, 25]}
        intensity={1.2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[-50, -50, -25]} intensity={0.4} />
      <spotLight
        position={[0, 100, 0]}
        angle={0.3}
        penumbra={1}
        intensity={0.5}
        castShadow
      />

      {/* Environment */}
      <Environment preset="city" />

      {/* Grid */}
      {showGrid && (
        <Grid
          args={[200, 200]}
          cellSize={10}
          cellThickness={0.6}
          cellColor="#475569"
          sectionSize={50}
          sectionThickness={1.2}
          sectionColor="#3b82f6"
          fadeDistance={400}
          fadeStrength={1}
          followCamera={false}
          infiniteGrid={false}
        />
      )}

      {/* Axes Helper */}
      {showAxes && <axesHelper args={[60]} />}

      {/* Flow Visualization - Particles */}
      <FlowVisualization 
        velocity={flowVelocity}
        angleOfAttack={flowAngleOfAttack}
        enabled={showFlowParticles}
        particleCount={2000}
      />

      {/* Flow Visualization - Streamlines */}
      <Streamlines
        velocity={flowVelocity}
        angleOfAttack={flowAngleOfAttack}
        enabled={showStreamlines}
        lineCount={16}
      />

      {/* Flow Visualization - Smoke */}
      <SmokeVisualization
        velocity={flowVelocity}
        angleOfAttack={flowAngleOfAttack}
        enabled={showSmoke}
        smokeLines={8}
      />

      {/* Control Point Markers */}
      {suctionPoint && ejectionPoint && (
        <ControlPointMarkers
          suctionPoint={suctionPoint}
          ejectionPoint={ejectionPoint}
          enabled={showControlPoints}
          coordinateData={coordinateData || undefined}
        />
      )}

      {/* Airship Model */}
      <AirshipModel 
        coordinateData={coordinateData || undefined}
        wireframe={wireframe}
        color={color}
        opacity={opacity}
      />

      {/* Controls */}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={30}
        maxDistance={500}
        maxPolarAngle={Math.PI}
        enablePan={true}
        panSpeed={0.8}
        rotateSpeed={0.6}
        zoomSpeed={0.8}
      />
    </Canvas>
  )
}
