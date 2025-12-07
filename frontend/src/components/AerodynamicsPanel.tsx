import { useState, useEffect } from 'react'
import { 
  calculateAerodynamics, 
  formatNumber, 
  formatScientific, 
  formatPercentage,
  AerodynamicResults 
} from '../utils/aerodynamics'

interface AerodynamicsPanelProps {
  onFlowParamsChange?: (velocity: number, angleOfAttack: number) => void;
}

export default function AerodynamicsPanel({ onFlowParamsChange }: AerodynamicsPanelProps) {
  const [velocity, setVelocity] = useState(30) // m/s
  const [angleOfAttack, setAngleOfAttack] = useState(0) // degrees
  const [altitude, setAltitude] = useState(0) // meters
  const [results, setResults] = useState<AerodynamicResults | null>(null)
  const [activeTab, setActiveTab] = useState<'coefficients' | 'forces' | 'flow' | 'performance'>('coefficients')

  // Calculate aerodynamics whenever inputs change
  useEffect(() => {
    const calculated = calculateAerodynamics({
      velocity,
      angleOfAttack,
      altitude
    })
    setResults(calculated)
    
    // Notify parent of flow parameter changes
    if (onFlowParamsChange) {
      onFlowParamsChange(velocity, angleOfAttack)
    }
  }, [velocity, angleOfAttack, altitude, onFlowParamsChange])

  const tabs = [
    { id: 'coefficients', label: 'Coefficients', icon: '📊' },
    { id: 'forces', label: 'Forces', icon: '⚡' },
    { id: 'flow', label: 'Flow', icon: '🌊' },
    { id: 'performance', label: 'Performance', icon: '🎯' },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
          Aerodynamic Analysis
        </h2>
        <p className="text-slate-400 text-sm">Real-time physics simulation</p>
      </div>

      {/* Flow Conditions */}
      <div className="bg-gradient-to-br from-slate-800/60 to-slate-800/40 rounded-xl p-6 border border-slate-700/50 shadow-lg">
        <h3 className="text-white font-semibold mb-5 flex items-center gap-2 text-lg">
          <span className="text-blue-400 text-xl">⚙️</span> 
          <span>Flow Conditions</span>
        </h3>
        
        <div className="space-y-6">
          {/* Velocity Input */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-slate-300 text-sm font-medium">Velocity</label>
              <div className="flex items-center gap-2">
                <span className="text-blue-400 font-bold text-lg">{velocity}</span>
                <span className="text-slate-500 text-sm">m/s</span>
              </div>
            </div>
            <input
              type="range"
              min="5"
              max="50"
              step="0.5"
              value={velocity}
              onChange={(e) => setVelocity(Number(e.target.value))}
              className="w-full h-3 bg-slate-700/50 rounded-full appearance-none cursor-pointer slider-thumb"
              style={{
                background: `linear-gradient(to right, rgb(59, 130, 246) 0%, rgb(59, 130, 246) ${((velocity - 5) / 45) * 100}%, rgb(51, 65, 85) ${((velocity - 5) / 45) * 100}%, rgb(51, 65, 85) 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-slate-500 mt-2">
              <span>5 m/s</span>
              <span className="text-slate-400">≈ {(velocity * 3.6).toFixed(1)} km/h</span>
              <span>50 m/s</span>
            </div>
          </div>

          {/* Angle of Attack Input */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-slate-300 text-sm font-medium">Angle of Attack</label>
              <div className="flex items-center gap-2">
                <span className="text-purple-400 font-bold text-lg">{angleOfAttack}</span>
                <span className="text-slate-500 text-sm">°</span>
              </div>
            </div>
            <input
              type="range"
              min="-15"
              max="15"
              step="0.5"
              value={angleOfAttack}
              onChange={(e) => setAngleOfAttack(Number(e.target.value))}
              className="w-full h-3 bg-slate-700/50 rounded-full appearance-none cursor-pointer slider-thumb"
              style={{
                background: `linear-gradient(to right, rgb(168, 85, 247) 0%, rgb(168, 85, 247) ${((angleOfAttack + 15) / 30) * 100}%, rgb(51, 65, 85) ${((angleOfAttack + 15) / 30) * 100}%, rgb(51, 65, 85) 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-slate-500 mt-2">
              <span>-15°</span>
              <span>0°</span>
              <span>+15°</span>
            </div>
          </div>

          {/* Altitude Input */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-slate-300 text-sm font-medium">Altitude</label>
              <div className="flex items-center gap-2">
                <span className="text-green-400 font-bold text-lg">{altitude}</span>
                <span className="text-slate-500 text-sm">m</span>
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="5000"
              step="50"
              value={altitude}
              onChange={(e) => setAltitude(Number(e.target.value))}
              className="w-full h-3 bg-slate-700/50 rounded-full appearance-none cursor-pointer slider-thumb"
              style={{
                background: `linear-gradient(to right, rgb(34, 197, 94) 0%, rgb(34, 197, 94) ${(altitude / 5000) * 100}%, rgb(51, 65, 85) ${(altitude / 5000) * 100}%, rgb(51, 65, 85) 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-slate-500 mt-2">
              <span>Sea Level</span>
              <span>5000 m</span>
            </div>
          </div>
        </div>
      </div>

      {/* Results Tabs */}
      {results && (
        <>
          {/* Tab Navigation */}
          <div className="flex gap-2 bg-slate-800/40 p-2 rounded-xl border border-slate-700/50">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex-1 py-3 px-4 rounded-lg font-medium text-sm transition-all
                  ${activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
                  }
                `}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="space-y-4">
            {/* Coefficients Tab */}
            {activeTab === 'coefficients' && (
              <div className="space-y-4 fade-in">
                <div className="grid grid-cols-2 gap-4">
                  <MetricCard
                    label="Drag Coefficient"
                    value={formatNumber(results.dragCoefficient, 4)}
                    color="red"
                    icon="🔴"
                  />
                  <MetricCard
                    label="Lift Coefficient"
                    value={formatNumber(results.liftCoefficient, 4)}
                    color="blue"
                    icon="🔵"
                  />
                </div>
                <MetricCard
                  label="L/D Ratio (Efficiency)"
                  value={formatNumber(results.liftToDragRatio, 3)}
                  color="green"
                  icon="🟢"
                  fullWidth
                />
                <MetricCard
                  label="Moment Coefficient"
                  value={formatNumber(results.momentCoefficient, 4)}
                  color="purple"
                  icon="🟣"
                  fullWidth
                />
              </div>
            )}

            {/* Forces Tab */}
            {activeTab === 'forces' && (
              <div className="space-y-4 fade-in">
                <DataRow label="Drag Force" value={`${formatNumber(results.dragForce, 4)} N`} color="red" />
                <DataRow label="Lift Force" value={`${formatNumber(results.liftForce, 4)} N`} color="blue" />
                <DataRow label="Pitching Moment" value={`${formatNumber(results.pitchingMoment, 4)} N·m`} color="purple" />
                <DataRow label="Resultant Force" value={`${formatNumber(results.resultantForce, 4)} N`} color="green" />
                <DataRow label="Resultant Angle" value={`${formatNumber(results.resultantAngle, 2)}°`} color="yellow" />
                <DataRow label="Dynamic Pressure" value={`${formatNumber(results.dynamicPressure, 2)} Pa`} />
              </div>
            )}

            {/* Flow Tab */}
            {activeTab === 'flow' && (
              <div className="space-y-4 fade-in">
                <DataRow 
                  label="Reynolds Number" 
                  value={formatScientific(results.reynoldsNumber, 2)} 
                  color="yellow"
                  badge={results.flowRegime}
                />
                <DataRow 
                  label="Mach Number" 
                  value={formatNumber(results.machNumber, 4)} 
                  color="cyan"
                  badge={results.compressibilityEffect}
                />
                <DataRow label="Air Density" value={`${formatNumber(results.airDensity, 4)} kg/m³`} />
                <DataRow label="Air Temperature" value={`${formatNumber(results.airTemperature, 2)} K`} />
                <DataRow label="Speed of Sound" value={`${formatNumber(results.speedOfSound, 2)} m/s`} />
                <DataRow label="Skin Friction Coeff." value={formatNumber(results.skinFrictionCoefficient, 5)} />
              </div>
            )}

            {/* Performance Tab */}
            {activeTab === 'performance' && (
              <div className="space-y-4 fade-in">
                <div className="bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-xl p-6 border border-green-500/30">
                  <div className="text-center mb-4">
                    <div className="text-sm text-green-300 mb-2">Aerodynamic Efficiency</div>
                    <div className="text-5xl font-bold text-green-400">
                      {formatPercentage(results.efficiency, 1)}
                    </div>
                  </div>
                  <div className="w-full bg-slate-800/50 rounded-full h-3 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-green-500 to-blue-500 transition-all duration-500"
                      style={{ width: `${results.efficiency}%` }}
                    />
                  </div>
                </div>

                <DataRow label="Power Required" value={`${formatNumber(results.powerRequired, 2)} W`} color="orange" />
                <DataRow label="Reference Area" value={`${formatNumber(results.referenceArea, 6)} m²`} />
                <DataRow label="Reference Length" value={`${formatNumber(results.referenceLength, 4)} m`} />

                {/* Performance Indicators */}
                <div className="space-y-2 mt-4">
                  {results.efficiency > 60 && (
                    <StatusBadge type="success" message="Excellent aerodynamic performance" />
                  )}
                  {results.efficiency > 30 && results.efficiency <= 60 && (
                    <StatusBadge type="warning" message="Moderate aerodynamic performance" />
                  )}
                  {results.efficiency <= 30 && (
                    <StatusBadge type="error" message="Low efficiency - high drag" />
                  )}
                  {Math.abs(angleOfAttack) > 12 && (
                    <StatusBadge type="warning" message="Approaching stall conditions" />
                  )}
                  {results.machNumber > 0.3 && (
                    <StatusBadge type="info" message="Compressibility effects present" />
                  )}
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}

// Helper Components
function MetricCard({ label, value, color, icon, fullWidth = false }: {
  label: string;
  value: string;
  color: string;
  icon: string;
  fullWidth?: boolean;
}) {
  const colorClasses = {
    red: 'from-red-500/10 to-red-500/5 border-red-500/20 hover:border-red-500/40 text-red-400',
    blue: 'from-blue-500/10 to-blue-500/5 border-blue-500/20 hover:border-blue-500/40 text-blue-400',
    green: 'from-green-500/10 to-green-500/5 border-green-500/20 hover:border-green-500/40 text-green-400',
    purple: 'from-purple-500/10 to-purple-500/5 border-purple-500/20 hover:border-purple-500/40 text-purple-400',
  }[color];

  return (
    <div className={`bg-gradient-to-br ${colorClasses} rounded-xl p-5 border transition-all ${fullWidth ? 'col-span-2' : ''}`}>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">{icon}</span>
        <div className="text-xs uppercase tracking-wider font-medium opacity-70">{label}</div>
      </div>
      <div className="text-3xl font-bold">{value}</div>
    </div>
  );
}

function DataRow({ label, value, color, badge }: {
  label: string;
  value: string;
  color?: string;
  badge?: string;
}) {
  const valueColor = color ? {
    red: 'text-red-400',
    blue: 'text-blue-400',
    green: 'text-green-400',
    purple: 'text-purple-400',
    yellow: 'text-yellow-400',
    orange: 'text-orange-400',
    cyan: 'text-cyan-400',
  }[color] : 'text-slate-200';

  return (
    <div className="flex justify-between items-center py-3 px-4 bg-slate-900/50 rounded-lg border border-slate-700/30 hover:border-slate-600/50 transition-all">
      <span className="text-slate-300 font-medium">{label}</span>
      <div className="flex items-center gap-2">
        {badge && (
          <span className="text-xs px-2 py-1 bg-slate-800 rounded-full text-slate-400 capitalize">
            {badge}
          </span>
        )}
        <span className={`font-mono font-bold ${valueColor}`}>{value}</span>
      </div>
    </div>
  );
}

function StatusBadge({ type, message }: {
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
}) {
  const styles = {
    success: 'bg-green-500/10 border-green-500/30 text-green-300',
    warning: 'bg-yellow-500/10 border-yellow-500/30 text-yellow-300',
    error: 'bg-red-500/10 border-red-500/30 text-red-300',
    info: 'bg-blue-500/10 border-blue-500/30 text-blue-300',
  }[type];

  const icons = {
    success: '✓',
    warning: '⚠',
    error: '!',
    info: 'ℹ',
  }[type];

  return (
    <div className={`flex items-center gap-3 text-sm ${styles} px-4 py-3 rounded-lg border`}>
      <span className="text-lg font-bold">{icons}</span>
      <span>{message}</span>
    </div>
  );
}
