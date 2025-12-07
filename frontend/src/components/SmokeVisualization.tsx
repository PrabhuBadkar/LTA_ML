import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface SmokeVisualizationProps {
  velocity: number;
  angleOfAttack: number;
  enabled: boolean;
  smokeLines?: number;
}

interface SmokeParticle {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  age: number;
  maxAge: number;
  size: number;
}

export default function SmokeVisualization({ 
  velocity, 
  angleOfAttack, 
  enabled,
  smokeLines = 8 
}: SmokeVisualizationProps) {
  const groupRef = useRef<THREE.Group>(null)
  const smokeTrailsRef = useRef<SmokeParticle[][]>([])
  const meshesRef = useRef<THREE.Mesh[]>([])
  
  // Initialize smoke trails
  useEffect(() => {
    if (!enabled) return
    
    // Create smoke injection points (evenly spaced vertically)
    const trails: SmokeParticle[][] = []
    const spacing = 20
    
    for (let i = 0; i < smokeLines; i++) {
      const y = (i - smokeLines / 2 + 0.5) * spacing
      trails.push([])
    }
    
    smokeTrailsRef.current = trails
  }, [enabled, smokeLines])
  
  // Create smoke trail meshes
  const smokeMeshes = useMemo(() => {
    if (!enabled) return []
    
    const meshes: THREE.Mesh[] = []
    
    for (let i = 0; i < smokeLines; i++) {
      // Create tube geometry for smoke trail
      const geometry = new THREE.BufferGeometry()
      const material = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.6,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      })
      
      const mesh = new THREE.Mesh(geometry, material)
      meshes.push(mesh)
    }
    
    meshesRef.current = meshes
    return meshes
  }, [enabled, smokeLines])
  
  // Animate smoke
  useFrame((state, delta) => {
    if (!enabled || !groupRef.current) return
    
    const trails = smokeTrailsRef.current
    const meshes = meshesRef.current
    const aoaRad = (angleOfAttack * Math.PI) / 180
    const flowSpeed = velocity / 10
    
    const spacing = 20
    
    // Update each smoke trail
    trails.forEach((trail, trailIndex) => {
      const y = (trailIndex - smokeLines / 2 + 0.5) * spacing
      
      // Inject new smoke particle
      if (trail.length === 0 || trail[trail.length - 1].position.x > -95) {
        const particle: SmokeParticle = {
          position: new THREE.Vector3(-100, y, 0),
          velocity: new THREE.Vector3(flowSpeed, 0, 0),
          age: 0,
          maxAge: 15, // seconds
          size: 2 + Math.random() * 2,
        }
        trail.push(particle)
      }
      
      // Update existing particles
      for (let i = trail.length - 1; i >= 0; i--) {
        const particle = trail[i]
        particle.age += delta
        
        // Remove old particles
        if (particle.age > particle.maxAge) {
          trail.splice(i, 1)
          continue
        }
        
        const x = particle.position.x
        const y = particle.position.y
        const z = particle.position.z
        const r = Math.sqrt(y * y + z * z)
        
        // Airship influence
        const airshipLength = 81.2 / 100
        const airshipRadius = 19.1 / 200
        
        let vx = flowSpeed
        let vy = 0
        let vz = 0
        
        if (x > -10 && x < airshipLength * 100 && r < airshipRadius * 150) {
          const normalizedX = x / (airshipLength * 100)
          
          // Flow deflection around body
          if (r > 0.1) {
            const deflectionFactor = Math.exp(-r / 25) * (1 - Math.abs(normalizedX))
            const radialDeflection = deflectionFactor * 3
            
            vy = (y / r) * radialDeflection
            vz = (z / r) * radialDeflection
          }
          
          // Angle of attack effect
          if (Math.abs(aoaRad) > 0.01) {
            const aoaEffect = Math.sin(aoaRad) * flowSpeed * 0.5
            const xFactor = Math.exp(-Math.abs(normalizedX - 0.5) * 2)
            vy += aoaEffect * xFactor * (x > 0 ? 1 : -1)
          }
          
          // Wake turbulence
          if (x > airshipLength * 80) {
            const wakeFactor = Math.exp(-(x - airshipLength * 80) / 20)
            vy += (Math.random() - 0.5) * wakeFactor * flowSpeed * 0.4
            vz += (Math.random() - 0.5) * wakeFactor * flowSpeed * 0.4
            vx *= (1 - wakeFactor * 0.3)
          }
        }
        
        // Update velocity with damping
        const damping = 0.9
        particle.velocity.x = particle.velocity.x * damping + vx * (1 - damping)
        particle.velocity.y = particle.velocity.y * damping + vy * (1 - damping)
        particle.velocity.z = particle.velocity.z * damping + vz * (1 - damping)
        
        // Update position
        particle.position.x += particle.velocity.x * delta * 10
        particle.position.y += particle.velocity.y * delta * 10
        particle.position.z += particle.velocity.z * delta * 10
        
        // Add turbulent diffusion (smoke spreading)
        const diffusion = 0.3 * (particle.age / particle.maxAge)
        particle.position.y += (Math.random() - 0.5) * diffusion
        particle.position.z += (Math.random() - 0.5) * diffusion
      }
      
      // Update mesh geometry
      if (trail.length > 1 && meshes[trailIndex]) {
        const positions: number[] = []
        const colors: number[] = []
        const indices: number[] = []
        
        // Create tube from trail points
        const tubeRadius = 1.5
        const segments = 8
        
        for (let i = 0; i < trail.length; i++) {
          const particle = trail[i]
          const ageFactor = 1 - (particle.age / particle.maxAge)
          
          // Create ring of vertices
          for (let j = 0; j <= segments; j++) {
            const theta = (j / segments) * Math.PI * 2
            const radius = tubeRadius * (1 + particle.age * 0.3) // Expand over time
            
            const px = particle.position.x
            const py = particle.position.y + Math.cos(theta) * radius
            const pz = particle.position.z + Math.sin(theta) * radius
            
            positions.push(px, py, pz)
            
            // Color fades with age (white to gray)
            const colorValue = 0.8 + ageFactor * 0.2
            colors.push(colorValue, colorValue, colorValue)
          }
          
          // Create faces
          if (i < trail.length - 1) {
            for (let j = 0; j < segments; j++) {
              const a = i * (segments + 1) + j
              const b = a + segments + 1
              const c = a + 1
              const d = b + 1
              
              indices.push(a, b, c)
              indices.push(b, d, c)
            }
          }
        }
        
        const geometry = meshes[trailIndex].geometry as THREE.BufferGeometry
        geometry.setIndex(indices)
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
        geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
        geometry.computeVertexNormals()
        
        // Update material opacity based on trail length
        const material = meshes[trailIndex].material as THREE.MeshBasicMaterial
        material.opacity = Math.min(trail.length / 20, 0.7)
      }
    })
  })
  
  if (!enabled) return null
  
  return (
    <group ref={groupRef}>
      {smokeMeshes.map((mesh, index) => (
        <primitive key={index} object={mesh} />
      ))}
    </group>
  )
}
