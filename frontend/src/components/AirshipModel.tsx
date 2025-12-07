import { useRef, useMemo } from 'react'
import { Mesh, BufferGeometry, Vector3, Float32BufferAttribute } from 'three'

interface AirshipModelProps {
  coordinateData?: Array<{ section: string; x_cm: number; y_cm: number }>;
  wireframe?: boolean;
  color?: string;
  opacity?: number;
}

const DMAX = 19.1
const L = 81.2

export default function AirshipModel({ 
  coordinateData, 
  wireframe = false,
  color = '#3b82f6',
  opacity = 0.9
}: AirshipModelProps) {
  const meshRef = useRef<Mesh>(null)

  // Generate airship geometry from profile
  const geometry = useMemo(() => {
    if (coordinateData && coordinateData.length > 0) {
      // Use actual CSV data
      return generateGeometryFromCSV(coordinateData)
    } else {
      // Use default ellipsoid shape for testing
      return generateDefaultGeometry()
    }
  }, [coordinateData])

  return (
    <mesh ref={meshRef} geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial
        color={color}
        wireframe={wireframe}
        transparent
        opacity={opacity}
        metalness={0.3}
        roughness={0.4}
      />
    </mesh>
  )
}

// Generate geometry from CSV coordinate data
function generateGeometryFromCSV(data: Array<{ section: string; x_cm: number; y_cm: number }>) {
  const geometry = new BufferGeometry()
  const segments = 64 // Angular divisions
  
  const vertices: number[] = []
  const indices: number[] = []
  const normals: number[] = []
  
  // Create revolution surface from 2D profile
  for (let i = 0; i < data.length; i++) {
    const x = data[i].x_cm
    const r = data[i].y_cm
    
    for (let j = 0; j <= segments; j++) {
      const theta = (j / segments) * Math.PI * 2
      
      // Convert to 3D coordinates (revolution around X axis)
      const vx = x
      const vy = r * Math.cos(theta)
      const vz = r * Math.sin(theta)
      
      vertices.push(vx, vy, vz)
      
      // Calculate normals (simplified)
      const normal = new Vector3(0, Math.cos(theta), Math.sin(theta))
      normals.push(normal.x, normal.y, normal.z)
    }
  }
  
  // Generate indices for triangles
  for (let i = 0; i < data.length - 1; i++) {
    for (let j = 0; j < segments; j++) {
      const a = i * (segments + 1) + j
      const b = a + segments + 1
      const c = a + 1
      const d = b + 1
      
      indices.push(a, b, c)
      indices.push(b, d, c)
    }
  }
  
  geometry.setIndex(indices)
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3))
  geometry.setAttribute('normal', new Float32BufferAttribute(normals, 3))
  geometry.computeVertexNormals() // Recalculate normals for smooth shading
  
  return geometry
}

// Generate default ellipsoid geometry for testing
function generateDefaultGeometry() {
  const geometry = new BufferGeometry()
  const segments = 64
  const rings = 32
  
  const vertices: number[] = []
  const indices: number[] = []
  const normals: number[] = []
  
  // Generate vertices for a body of revolution (ellipsoid)
  for (let ring = 0; ring <= rings; ring++) {
    const v = ring / rings
    const theta = v * Math.PI
    
    for (let segment = 0; segment <= segments; segment++) {
      const u = segment / segments
      const phi = u * Math.PI * 2
      
      // Ellipsoid shape
      const x = (L / 2) * Math.cos(theta)
      const radius = (DMAX / 2) * Math.sin(theta)
      const y = radius * Math.cos(phi)
      const z = radius * Math.sin(phi)
      
      vertices.push(x, y, z)
      
      // Normals
      const normal = new Vector3(
        Math.cos(theta) / (L / 2),
        Math.cos(phi) * Math.sin(theta) / (DMAX / 2),
        Math.sin(phi) * Math.sin(theta) / (DMAX / 2)
      ).normalize()
      normals.push(normal.x, normal.y, normal.z)
    }
  }
  
  // Generate indices
  for (let ring = 0; ring < rings; ring++) {
    for (let segment = 0; segment < segments; segment++) {
      const a = ring * (segments + 1) + segment
      const b = a + segments + 1
      const c = a + 1
      const d = b + 1
      
      indices.push(a, b, c)
      indices.push(b, d, c)
    }
  }
  
  geometry.setIndex(indices)
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3))
  geometry.setAttribute('normal', new Float32BufferAttribute(normals, 3))
  
  return geometry
}
