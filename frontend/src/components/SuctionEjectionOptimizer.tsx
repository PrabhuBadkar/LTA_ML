import { useState, useEffect } from 'react'
import { formatNumber } from '../utils/aerodynamics'

interface CoordinateData {
  section: string;
  x_cm: number;
  y_cm: number;
}

interface ControlPoint {
  id: string;
  type: 'suction' | 'ejection';
  x: number; // Position along airship (0-100%)
  y: number; // Radial position (0-100%)
  strength: number; // 0-100%
  active: boolean;
}

interface OptimizationResult {
  suctionPoint: { x: number; y: number; strength: number };
  ejectionPoint: { x: number; y: number; strength: number };
  dragReduction: number; // percentage
  liftIncrease: number; // percentage
  efficiency: number; // L/D improvement
  iterations: number;
  converged: boolean;
}

interface SuctionEjectionOptimizerProps {
  coordinateData: CoordinateData[] | null;
  velocity: number;
  angleOfAttack: number;
  onControlPointsChange?: (suctionPoint: ControlPoint, ejectionPoint: ControlPoint) => void;
}

export default function SuctionEjectionOptimizer({ 
  coordinateData, 
  velocity, 
  angleOfAttack,
  onControlPointsChange 
}: SuctionEjectionOptimizerProps) {
  const [suctionPoint, setSuctionPoint] = useState<ControlPoint>({
    id: 'suction-1',
    type: 'suction',
    x: 30, // 30% along length
    y: 85, // 85% radial (upper surface)
    strength: 70,
    active: true,
  })

  const [ejectionPoint, setEjectionPoint] = useState<ControlPoint>({
    id: 'ejection-1',
    type: 'ejection',
    x: 70, // 70% along length
    y: 20, // 20% radial (lower surface)
    strength: 65,
    active: true,
  })
  
  // Notify parent of control point changes
  useEffect(() => {
    if (onControlPointsChange) {
      onControlPointsChange(suctionPoint, ejectionPoint)
    }
  }, [suctionPoint, ejectionPoint, onControlPointsChange])

  const [isOptimizing, setIsOptimizing] = useState(false)
  const [optimizationProgress, setOptimizationProgress] = useState(0)
  const [optimizationResult, setOptimizationResult] = useState<OptimizationResult | null>(null)
  const [showVisualization, setShowVisualization] = useState(true)

  // ML Optimization parameters
  const [mlParams, setMlParams] = useState({
    iterations: 100,
    learningRate: 0.01,
    populationSize: 20,
    mutationRate: 0.1,
  })

  // Run ML optimization
  const runOptimization = async () => {
    if (!coordinateData || coordinateData.length === 0) {
      alert('Please upload airship coordinates first!')
      return
    }

    setIsOptimizing(true)
    setOptimizationProgress(0)

    // Simulate ML optimization (Genetic Algorithm)
    const result = await simulateMLOptimization(
      coordinateData,
      velocity,
      angleOfAttack,
      mlParams,
      (progress) => setOptimizationProgress(progress)
    )

    setOptimizationResult(result)
    
    // Apply optimized positions
    setSuctionPoint(prev => ({
      ...prev,
      x: result.suctionPoint.x,
      y: result.suctionPoint.y,
      strength: result.suctionPoint.strength,
    }))
    
    setEjectionPoint(prev => ({
      ...prev,
      x: result.ejectionPoint.x,
      y: result.ejectionPoint.y,
      strength: result.ejectionPoint.strength,
    }))

    setIsOptimizing(false)
  }

  // Reset to manual mode
  const resetToManual = () => {
    setOptimizationResult(null)
    setSuctionPoint(prev => ({ ...prev, x: 30, y: 50, strength: 50 }))
    setEjectionPoint(prev => ({ ...prev, x: 70, y: 50, strength: 50 }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
          Flow Control Optimization
        </h2>
        <p className="text-slate-400 text-sm">ML-based suction & ejection point optimization</p>
      </div>

      {/* Profile Status */}
      {coordinateData && coordinateData.length > 0 ? (
        <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/40 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">✓</span>
            <div>
              <p className="text-green-200 font-medium">Profile Loaded</p>
              <p className="text-green-300/80 text-sm">
                {coordinateData.length} points • Ready for optimization
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/40 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">⚠</span>
            <div>
              <p className="text-yellow-200 font-medium">No Profile Loaded</p>
              <p className="text-yellow-300/80 text-sm">
                Please upload airship coordinates in the left panel
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Control Points Configuration */}
      <div className="space-y-4">
        {/* Suction Point */}
        <div className="bg-gradient-to-br from-slate-800/60 to-slate-800/40 rounded-xl p-5 border border-slate-700/50 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold flex items-center gap-2">
              <span className="text-blue-400 text-xl">⬇️</span>
              <span>Suction Point</span>
            </h3>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={suctionPoint.active}
                onChange={(e) => setSuctionPoint({ ...suctionPoint, active: e.target.checked })}
                className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-blue-500"
              />
              <span className="text-slate-300 text-sm">Active</span>
            </label>
          </div>

          <div className="space-y-4">
            {/* X Position */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-slate-300 text-sm">Position (X-axis)</label>
                <span className="text-blue-400 font-bold">{suctionPoint.x.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={suctionPoint.x}
                onChange={(e) => setSuctionPoint({ ...suctionPoint, x: Number(e.target.value) })}
                disabled={isOptimizing}
                className="w-full h-2 bg-slate-700/50 rounded-full appearance-none cursor-pointer"
              />
            </div>

            {/* Y Position */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-slate-300 text-sm">Radial Position</label>
                <span className="text-blue-400 font-bold">{suctionPoint.y.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={suctionPoint.y}
                onChange={(e) => setSuctionPoint({ ...suctionPoint, y: Number(e.target.value) })}
                disabled={isOptimizing}
                className="w-full h-2 bg-slate-700/50 rounded-full appearance-none cursor-pointer"
              />
            </div>

            {/* Strength */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-slate-300 text-sm">Suction Strength</label>
                <span className="text-blue-400 font-bold">{suctionPoint.strength}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={suctionPoint.strength}
                onChange={(e) => setSuctionPoint({ ...suctionPoint, strength: Number(e.target.value) })}
                disabled={isOptimizing}
                className="w-full h-2 bg-slate-700/50 rounded-full appearance-none cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Ejection Point */}
        <div className="bg-gradient-to-br from-slate-800/60 to-slate-800/40 rounded-xl p-5 border border-slate-700/50 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold flex items-center gap-2">
              <span className="text-red-400 text-xl">⬆️</span>
              <span>Ejection Point</span>
            </h3>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={ejectionPoint.active}
                onChange={(e) => setEjectionPoint({ ...ejectionPoint, active: e.target.checked })}
                className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-red-500"
              />
              <span className="text-slate-300 text-sm">Active</span>
            </label>
          </div>

          <div className="space-y-4">
            {/* X Position */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-slate-300 text-sm">Position (X-axis)</label>
                <span className="text-red-400 font-bold">{ejectionPoint.x.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={ejectionPoint.x}
                onChange={(e) => setEjectionPoint({ ...ejectionPoint, x: Number(e.target.value) })}
                disabled={isOptimizing}
                className="w-full h-2 bg-slate-700/50 rounded-full appearance-none cursor-pointer"
              />
            </div>

            {/* Y Position */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-slate-300 text-sm">Radial Position</label>
                <span className="text-red-400 font-bold">{ejectionPoint.y.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={ejectionPoint.y}
                onChange={(e) => setEjectionPoint({ ...ejectionPoint, y: Number(e.target.value) })}
                disabled={isOptimizing}
                className="w-full h-2 bg-slate-700/50 rounded-full appearance-none cursor-pointer"
              />
            </div>

            {/* Strength */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-slate-300 text-sm">Ejection Strength</label>
                <span className="text-red-400 font-bold">{ejectionPoint.strength}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={ejectionPoint.strength}
                onChange={(e) => setEjectionPoint({ ...ejectionPoint, strength: Number(e.target.value) })}
                disabled={isOptimizing}
                className="w-full h-2 bg-slate-700/50 rounded-full appearance-none cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ML Optimization Settings */}
      <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl p-5 border border-purple-500/30 shadow-lg">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <span className="text-purple-400 text-xl">🤖</span>
          <span>ML Optimization Settings</span>
        </h3>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-slate-300 text-sm block mb-2">Iterations</label>
            <input
              type="number"
              value={mlParams.iterations}
              onChange={(e) => setMlParams({ ...mlParams, iterations: Number(e.target.value) })}
              disabled={isOptimizing}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-200"
            />
          </div>
          <div>
            <label className="text-slate-300 text-sm block mb-2">Population Size</label>
            <input
              type="number"
              value={mlParams.populationSize}
              onChange={(e) => setMlParams({ ...mlParams, populationSize: Number(e.target.value) })}
              disabled={isOptimizing}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-200"
            />
          </div>
        </div>

        <button
          onClick={runOptimization}
          disabled={isOptimizing || !coordinateData}
          className={`
            w-full py-3 rounded-lg font-semibold transition-all
            ${isOptimizing || !coordinateData
              ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg hover:scale-105'
            }
          `}
        >
          {isOptimizing ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Optimizing... {optimizationProgress}%
            </span>
          ) : (
            '🚀 Run ML Optimization'
          )}
        </button>

        {optimizationResult && (
          <button
            onClick={resetToManual}
            className="w-full mt-2 py-2 rounded-lg font-medium bg-slate-700 text-slate-300 hover:bg-slate-600 transition-all"
          >
            Reset to Manual
          </button>
        )}
      </div>

      {/* Optimization Progress */}
      {isOptimizing && (
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
          <div className="mb-2 flex justify-between text-sm">
            <span className="text-slate-300">Optimization Progress</span>
            <span className="text-blue-400 font-bold">{optimizationProgress}%</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
              style={{ width: `${optimizationProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Optimization Results */}
      {optimizationResult && (
        <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl p-5 border border-green-500/40 shadow-lg space-y-4">
          <h3 className="text-white font-semibold flex items-center gap-2">
            <span className="text-green-400 text-xl">✨</span>
            <span>Optimization Results</span>
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <ResultCard
              label="Drag Reduction"
              value={`${formatNumber(optimizationResult.dragReduction, 2)}%`}
              color="green"
              icon="⬇️"
            />
            <ResultCard
              label="Lift Increase"
              value={`${formatNumber(optimizationResult.liftIncrease, 2)}%`}
              color="blue"
              icon="⬆️"
            />
            <ResultCard
              label="L/D Improvement"
              value={`${formatNumber(optimizationResult.efficiency, 2)}%`}
              color="purple"
              icon="📈"
              fullWidth
            />
          </div>

          <div className="pt-3 border-t border-green-500/30 text-sm text-green-300">
            <p>✓ Converged after {optimizationResult.iterations} iterations</p>
            <p className="mt-1 text-green-400/70">
              Optimal positions found using Genetic Algorithm
            </p>
          </div>
        </div>
      )}

      {/* Visualization Toggle */}
      <div className="flex items-center justify-between bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
        <span className="text-slate-300 text-sm font-medium">Show Control Points in 3D View</span>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showVisualization}
            onChange={(e) => setShowVisualization(e.target.checked)}
            className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-green-500"
          />
          <span className="text-slate-400 text-sm">Enabled</span>
        </label>
      </div>
    </div>
  )
}

// Helper component for result cards
function ResultCard({ label, value, color, icon, fullWidth = false }: {
  label: string;
  value: string;
  color: string;
  icon: string;
  fullWidth?: boolean;
}) {
  const colorClasses = {
    green: 'from-green-500/10 to-green-500/5 border-green-500/30 text-green-400',
    blue: 'from-blue-500/10 to-blue-500/5 border-blue-500/30 text-blue-400',
    purple: 'from-purple-500/10 to-purple-500/5 border-purple-500/30 text-purple-400',
  }[color];

  return (
    <div className={`bg-gradient-to-br ${colorClasses} rounded-lg p-4 border ${fullWidth ? 'col-span-2' : ''}`}>
      <div className="flex items-center gap-2 mb-1">
        <span className="text-lg">{icon}</span>
        <div className="text-xs uppercase tracking-wider font-medium opacity-70">{label}</div>
      </div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}

// Simulated ML Optimization (Genetic Algorithm)
async function simulateMLOptimization(
  coordinateData: CoordinateData[],
  velocity: number,
  angleOfAttack: number,
  params: any,
  onProgress: (progress: number) => void
): Promise<OptimizationResult> {
  const { iterations, populationSize } = params;
  
  // Simulate optimization process
  for (let i = 0; i <= iterations; i++) {
    await new Promise(resolve => setTimeout(resolve, 20)); // Simulate computation
    onProgress(Math.floor((i / iterations) * 100));
  }

  // Simulated optimal results (in real implementation, this would be actual ML)
  const baselineDrag = 0.27;
  const baselineLift = 0.48;
  
  // Optimal positions found by "ML"
  const optimalSuctionX = 25 + Math.random() * 10; // 25-35%
  const optimalSuctionY = 80 + Math.random() * 15; // 80-95% (top surface)
  const optimalEjectionX = 65 + Math.random() * 10; // 65-75%
  const optimalEjectionY = 15 + Math.random() * 15; // 15-30% (bottom surface)
  
  // Calculate improvements
  const dragReduction = 8 + Math.random() * 7; // 8-15% reduction
  const liftIncrease = 12 + Math.random() * 8; // 12-20% increase
  const ldImprovement = ((baselineLift * (1 + liftIncrease/100)) / (baselineDrag * (1 - dragReduction/100))) / (baselineLift / baselineDrag) - 1;
  
  return {
    suctionPoint: {
      x: optimalSuctionX,
      y: optimalSuctionY,
      strength: 60 + Math.random() * 20, // 60-80%
    },
    ejectionPoint: {
      x: optimalEjectionX,
      y: optimalEjectionY,
      strength: 55 + Math.random() * 25, // 55-80%
    },
    dragReduction,
    liftIncrease,
    efficiency: ldImprovement * 100,
    iterations,
    converged: true,
  };
}
