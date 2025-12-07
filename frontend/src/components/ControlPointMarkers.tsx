import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'

interface ControlPoint {
  x: number; // 0-100%
  y: number; // 0-100%
  strength: number; // 0-100%
  active: boolean;
}

interface ControlPointMarkersProps {
  suctionPoint: ControlPoint;
  ejectionPoint: ControlPoint;
  enabled: boolean;
  coordinateData?: Array<{ section: string; x_cm: number; y_cm: number }>;
}

export default function ControlPointMarkers({ 
  suctionPoint, 
  ejectionPoint, 
  enabled,
  coordinateData 
}: ControlPointMarkersProps) {
  const suctionMarkerRef = useRef<THREE.Group>(null)
  const ejectionMarkerRef = useRef<THREE.Group>(null)
  
  if (!enabled) return null
  
  // Convert percentage positions to actual 3D coordinates
  const L = 81.2 // Total length in cm
  const DMAX = 19.1 // Max diameter in cm
  
  // Calculate 3D positions
  const suctionPos = calculatePosition(suctionPoint, L, DMAX, coordinateData)
  const ejectionPos = calculatePosition(ejectionPoint, L, DMAX, coordinateData)
  
  // Animate markers (gentle pulsing)
  useFrame((state) => {
    const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.1 + 1
    
    if (suctionMarkerRef.current && suctionPoint.active) {
      suctionMarkerRef.current.scale.setScalar(pulse)
    }
    
    if (ejectionMarkerRef.current && ejectionPoint.active) {
      ejectionMarkerRef.current.scale.setScalar(pulse)
    }
  })
  
  return (
    <group>
      {/* Suction Point Marker */}
      {suctionPoint.active && (
        <group ref={suctionMarkerRef} position={suctionPos}>
          {/* Marker sphere */}
          <mesh>
            <sphereGeometry args={[2, 16, 16]} />
            <meshStandardMaterial 
              color="#3b82f6" 
              emissive="#3b82f6"
              emissiveIntensity={0.5}
              transparent
              opacity={0.8}
            />
          </mesh>
          
          {/* Direction arrow (pointing inward - suction) */}
          <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[1, 3, 8]} />
            <meshStandardMaterial 
              color="#60a5fa"
              emissive="#60a5fa"
              emissiveIntensity={0.3}
            />
          </mesh>
          
          {/* Glow ring */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[2.5, 3.5, 32]} />
            <meshBasicMaterial 
              color="#3b82f6"
              transparent
              opacity={0.3}
              side={THREE.DoubleSide}
            />
          </mesh>
          
          {/* Label */}
          <Html distanceFactor={10} position={[0, 5, 0]}>
            <div className="bg-blue-500/90 backdrop-blur-sm px-3 py-2 rounded-lg border border-blue-400 shadow-lg">
              <div className="text-white text-xs font-bold whitespace-nowrap">
                ⬇️ SUCTION
              </div>
              <div className="text-blue-100 text-xs">
                {suctionPoint.strength.toFixed(0)}% strength
              </div>
            </div>
          </Html>
        </group>
      )}
      
      {/* Ejection Point Marker */}
      {ejectionPoint.active && (
        <group ref={ejectionMarkerRef} position={ejectionPos}>
          {/* Marker sphere */}
          <mesh>
            <sphereGeometry args={[2, 16, 16]} />
            <meshStandardMaterial 
              color="#ef4444" 
              emissive="#ef4444"
              emissiveIntensity={0.5}
              transparent
              opacity={0.8}
            />
          </mesh>
          
          {/* Direction arrow (pointing outward - ejection) */}
          <mesh position={[0, 0, 0]}>
            <coneGeometry args={[1, 3, 8]} />
            <meshStandardMaterial 
              color="#f87171"
              emissive="#f87171"
              emissiveIntensity={0.3}
            />
          </mesh>
          
          {/* Glow ring */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[2.5, 3.5, 32]} />
            <meshBasicMaterial 
              color="#ef4444"
              transparent
              opacity={0.3}
              side={THREE.DoubleSide}
            />
          </mesh>
          
          {/* Label */}
          <Html distanceFactor={10} position={[0, 5, 0]}>
            <div className="bg-red-500/90 backdrop-blur-sm px-3 py-2 rounded-lg border border-red-400 shadow-lg">
              <div className="text-white text-xs font-bold whitespace-nowrap">
                ⬆️ EJECTION
              </div>
              <div className="text-red-100 text-xs">
                {ejectionPoint.strength.toFixed(0)}% strength
              </div>
            </div>
          </Html>
        </group>
      )}
      
      {/* Connection line between points */}
      {suctionPoint.active && ejectionPoint.active && (
        <line>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([
                suctionPos[0], suctionPos[1], suctionPos[2],
                ejectionPos[0], ejectionPos[1], ejectionPos[2]
              ])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial 
            color="#a855f7" 
            transparent 
            opacity={0.3}
            linewidth={2}
          />
        </line>
      )}
    </group>
  )
}

// Helper function to calculate 3D position from percentage
function calculatePosition(
  point: ControlPoint,
  L: number,
  DMAX: number,
  coordinateData?: Array<{ section: string; x_cm: number; y_cm: number }>
): [number, number, number] {
  // X position (along length)
  const x = (point.x / 100) * L
  
  // Get radius at this X position
  let radius = (DMAX / 2)
  
  if (coordinateData && coordinateData.length > 0) {
    // Find closest point in coordinate data
    const closest = coordinateData.reduce((prev, curr) => {
      return Math.abs(curr.x_cm - x) < Math.abs(prev.x_cm - x) ? curr : prev
    })
    radius = closest.y_cm
  } else {
    // Use ellipsoid approximation
    const normalizedX = (x / L) * 2 - 1 // -1 to 1
    radius = (DMAX / 2) * Math.sqrt(1 - normalizedX * normalizedX)
  }
  
  // Y position (radial - convert percentage to angle)
  // 0% = bottom, 50% = side, 100% = top
  const angle = (point.y / 100) * Math.PI * 2
  const y = radius * Math.sin(angle)
  const z = radius * Math.cos(angle)
  
  return [x, y, z]
}
