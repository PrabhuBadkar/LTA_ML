import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface FlowVisualizationProps {
  velocity: number;
  angleOfAttack: number;
  enabled: boolean;
  particleCount?: number;
}

export default function FlowVisualization({ 
  velocity, 
  angleOfAttack, 
  enabled,
  particleCount = 2000 
}: FlowVisualizationProps) {
  const particlesRef = useRef<THREE.Points>(null)
  const velocitiesRef = useRef<Float32Array>(new Float32Array(particleCount * 3))
  
  // Create particle geometry and material
  const { geometry, material } = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const sizes = new Float32Array(particleCount)
    
    // Initialize particles in a grid upstream of the airship
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      
      // Position particles upstream (negative X)
      positions[i3] = -100 + Math.random() * 50 // X: upstream
      positions[i3 + 1] = (Math.random() - 0.5) * 60 // Y: spread
      positions[i3 + 2] = (Math.random() - 0.5) * 60 // Z: spread
      
      // Color based on height (blue to cyan gradient)
      const heightFactor = (positions[i3 + 1] + 30) / 60
      colors[i3] = 0.2 + heightFactor * 0.3 // R
      colors[i3 + 1] = 0.5 + heightFactor * 0.5 // G
      colors[i3 + 2] = 1.0 // B
      
      // Size variation
      sizes[i] = 0.5 + Math.random() * 1.5
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
    
    const material = new THREE.PointsMaterial({
      size: 1.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
    
    return { geometry, material }
  }, [particleCount])
  
  // Initialize velocities
  useEffect(() => {
    const velocities = velocitiesRef.current
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      velocities[i3] = 1.0 // X velocity (flow direction)
      velocities[i3 + 1] = 0.0 // Y velocity
      velocities[i3 + 2] = 0.0 // Z velocity
    }
  }, [particleCount])
  
  // Animate particles
  useFrame((state, delta) => {
    if (!particlesRef.current || !enabled) return
    
    const positions = particlesRef.current.geometry.attributes.position.array as Float32Array
    const colors = particlesRef.current.geometry.attributes.color.array as Float32Array
    const velocities = velocitiesRef.current
    
    const aoaRad = (angleOfAttack * Math.PI) / 180
    const flowSpeed = velocity / 10 // Scale for visualization
    
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      
      const x = positions[i3]
      const y = positions[i3 + 1]
      const z = positions[i3 + 2]
      
      // Calculate distance from airship centerline
      const r = Math.sqrt(y * y + z * z)
      const distanceFromNose = x
      
      // Airship influence (simplified potential flow)
      let vx = flowSpeed
      let vy = 0
      let vz = 0
      
      // Check if particle is near the airship (simplified)
      const airshipLength = 81.2 / 100 // Convert cm to m
      const airshipRadius = 19.1 / 200 // Convert cm to m (radius)
      
      if (x > -10 && x < airshipLength * 100 && r < airshipRadius * 150) {
        // Particle is near airship - apply flow deflection
        const normalizedX = x / (airshipLength * 100)
        
        // Flow around the body (simplified streamline)
        if (r > 0.1) {
          const deflectionFactor = Math.exp(-r / 20) * (1 - Math.abs(normalizedX))
          
          // Radial deflection (flow around)
          const radialVelocity = flowSpeed * deflectionFactor * 2
          vy += (y / r) * radialVelocity
          vz += (z / r) * radialVelocity
          
          // Slow down near surface
          vx *= (1 - deflectionFactor * 0.5)
        }
        
        // Angle of attack effect (upwash/downwash)
        if (Math.abs(aoaRad) > 0.01) {
          const aoaEffect = Math.sin(aoaRad) * flowSpeed * 0.5
          const xFactor = Math.exp(-Math.abs(normalizedX - 0.5) * 2)
          vy += aoaEffect * xFactor * (x > 0 ? 1 : -1)
        }
        
        // Wake region (behind airship)
        if (x > airshipLength * 80) {
          const wakeFactor = Math.exp(-(x - airshipLength * 80) / 20)
          vy += (Math.random() - 0.5) * wakeFactor * flowSpeed * 0.3
          vz += (Math.random() - 0.5) * wakeFactor * flowSpeed * 0.3
          vx *= (1 - wakeFactor * 0.3)
        }
      }
      
      // Update velocities with damping
      const damping = 0.95
      velocities[i3] = velocities[i3] * damping + vx * (1 - damping)
      velocities[i3 + 1] = velocities[i3 + 1] * damping + vy * (1 - damping)
      velocities[i3 + 2] = velocities[i3 + 2] * damping + vz * (1 - damping)
      
      // Update positions
      positions[i3] += velocities[i3] * delta * 10
      positions[i3 + 1] += velocities[i3 + 1] * delta * 10
      positions[i3 + 2] += velocities[i3 + 2] * delta * 10
      
      // Reset particles that have passed through
      if (positions[i3] > 150) {
        positions[i3] = -100 + Math.random() * 20
        positions[i3 + 1] = (Math.random() - 0.5) * 60
        positions[i3 + 2] = (Math.random() - 0.5) * 60
        velocities[i3] = flowSpeed
        velocities[i3 + 1] = 0
        velocities[i3 + 2] = 0
      }
      
      // Update color based on velocity magnitude
      const speed = Math.sqrt(
        velocities[i3] ** 2 + 
        velocities[i3 + 1] ** 2 + 
        velocities[i3 + 2] ** 2
      )
      const speedFactor = Math.min(speed / (flowSpeed * 2), 1)
      
      colors[i3] = 0.2 + speedFactor * 0.8 // R: increases with speed
      colors[i3 + 1] = 0.5 + (1 - speedFactor) * 0.5 // G: decreases with speed
      colors[i3 + 2] = 1.0 // B: constant
    }
    
    particlesRef.current.geometry.attributes.position.needsUpdate = true
    particlesRef.current.geometry.attributes.color.needsUpdate = true
  })
  
  if (!enabled) return null
  
  return (
    <points ref={particlesRef} geometry={geometry} material={material} />
  )
}
