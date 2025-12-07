import { useMemo } from 'react'
import * as THREE from 'three'

interface StreamlinesProps {
  velocity: number;
  angleOfAttack: number;
  enabled: boolean;
  lineCount?: number;
}

export default function Streamlines({ 
  velocity, 
  angleOfAttack, 
  enabled,
  lineCount = 12 
}: StreamlinesProps) {
  
  const lines = useMemo(() => {
    if (!enabled) return []
    
    const streamlines: THREE.Line[] = []
    const aoaRad = (angleOfAttack * Math.PI) / 180
    
    // Create streamlines at different heights
    const spacing = 15
    const rows = Math.ceil(Math.sqrt(lineCount))
    
    for (let i = 0; i < lineCount; i++) {
      const row = Math.floor(i / rows)
      const col = i % rows
      
      const y = (row - rows / 2 + 0.5) * spacing
      const z = (col - rows / 2 + 0.5) * spacing
      
      const points: THREE.Vector3[] = []
      const colors: number[] = []
      
      // Generate streamline points
      let x = -100
      let currentY = y
      let currentZ = z
      
      const steps = 200
      const dx = 250 / steps
      
      for (let step = 0; step < steps; step++) {
        points.push(new THREE.Vector3(x, currentY, currentZ))
        
        // Calculate distance from centerline
        const r = Math.sqrt(currentY * currentY + currentZ * currentZ)
        
        // Airship influence
        const airshipLength = 81.2 / 100
        const airshipRadius = 19.1 / 200
        
        let dy = 0
        let dz = 0
        
        if (x > -10 && x < airshipLength * 100 && r < airshipRadius * 150) {
          const normalizedX = x / (airshipLength * 100)
          
          // Flow deflection around body
          if (r > 0.1) {
            const deflectionFactor = Math.exp(-r / 25) * (1 - Math.abs(normalizedX))
            const radialDeflection = deflectionFactor * 3
            
            dy = (currentY / r) * radialDeflection
            dz = (currentZ / r) * radialDeflection
          }
          
          // Angle of attack effect
          if (Math.abs(aoaRad) > 0.01) {
            const aoaEffect = Math.sin(aoaRad) * 2
            const xFactor = Math.exp(-Math.abs(normalizedX - 0.5) * 2)
            dy += aoaEffect * xFactor * (x > 0 ? 1 : -1)
          }
        }
        
        currentY += dy
        currentZ += dz
        x += dx
        
        // Color based on height (velocity indicator)
        const heightFactor = (currentY + 50) / 100
        colors.push(0.3 + heightFactor * 0.5, 0.5, 1.0)
      }
      
      // Create line geometry
      const geometry = new THREE.BufferGeometry().setFromPoints(points)
      const colorArray = new Float32Array(colors)
      geometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3))
      
      const material = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.4,
        linewidth: 2,
      })
      
      const line = new THREE.Line(geometry, material)
      streamlines.push(line)
    }
    
    return streamlines
  }, [enabled, angleOfAttack, lineCount])
  
  if (!enabled) return null
  
  return (
    <group>
      {lines.map((line, index) => (
        <primitive key={index} object={line} />
      ))}
    </group>
  )
}
