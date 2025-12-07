import { useState } from 'react'
import AirshipScene from './scenes/AirshipScene'
import CSVUploader from './components/CSVUploader'
import AerodynamicsPanel from './components/AerodynamicsPanel'
import SuctionEjectionOptimizer from './components/SuctionEjectionOptimizer'

interface CoordinateData {
  section: string;
  x_cm: number;
  y_cm: number;
}

function App() {
  const [coordinateData, setCoordinateData] = useState<CoordinateData[] | null>(null)
  const [stats, setStats] = useState<{ points: number; sections: string[] } | null>(null)
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(true)
  const [rightSidebarOpen, setRightSidebarOpen] = useState(true)
  
  // Flow visualization state
  const [flowVelocity, setFlowVelocity] = useState(30)
  const [flowAngleOfAttack, setFlowAngleOfAttack] = useState(0)
  const [showFlowParticles, setShowFlowParticles] = useState(false)
  const [showStreamlines, setShowStreamlines] = useState(false)
  const [showSmoke, setShowSmoke] = useState(false)
  const [activeRightTab, setActiveRightTab] = useState<'aerodynamics' | 'flowcontrol'>('aerodynamics')
  
  // Control points state
  const [suctionPoint, setSuctionPoint] = useState({ x: 30, y: 85, strength: 70, active: false })
  const [ejectionPoint, setEjectionPoint] = useState({ x: 70, y: 20, strength: 65, active: false })
  const [showControlPoints, setShowControlPoints] = useState(false)

  const handleDataLoaded = (data: CoordinateData[]) => {
    setCoordinateData(data)
    
    // Calculate stats
    const sections = [...new Set(data.map(d => d.section))]
    setStats({
      points: data.length,
      sections: sections
    })
  }

  // Sync flow parameters with aerodynamics panel
  const handleFlowParamsChange = (velocity: number, aoa: number) => {
    setFlowVelocity(velocity)
    setFlowAngleOfAttack(aoa)
  }

  return (
    <div className="w-full h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-slate-900/95 to-slate-900/80 backdrop-blur-xl border-b border-slate-700/50 shadow-2xl">
        <div className="max-w-7xl mx-auto px-8 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                LTA ML - Modified GNVR Airship
              </h1>
              <p className="text-slate-400 text-sm mt-2">
                Interactive 3D Visualization & Aerodynamic Analysis Platform
              </p>
            </div>
            {stats && (
              <div className="flex items-center gap-8">
                <div className="text-center px-6 py-3 bg-slate-800/50 rounded-xl border border-slate-700/50 backdrop-blur-sm">
                  <div className="text-slate-400 text-xs font-medium uppercase tracking-wider">Data Points</div>
                  <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mt-1">
                    {stats.points}
                  </div>
                </div>
                <div className="text-center px-6 py-3 bg-slate-800/50 rounded-xl border border-slate-700/50 backdrop-blur-sm">
                  <div className="text-slate-400 text-xs font-medium uppercase tracking-wider">Sections</div>
                  <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mt-1">
                    {stats.sections.length}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="w-full h-full pt-24">
        <div className="flex h-full gap-4 px-4 pb-4 relative">
          {/* Left Sidebar - Upload & Info */}
          <div 
            className={`
              bg-slate-900/40 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden
              transition-all duration-300 ease-in-out
              ${leftSidebarOpen ? 'w-96' : 'w-0'}
            `}
          >
            <div className={`p-6 overflow-y-auto h-full custom-scrollbar ${leftSidebarOpen ? 'opacity-100' : 'opacity-0'}`}>
              <CSVUploader onDataLoaded={handleDataLoaded} />
              
              {stats && (
                <div className="mt-8 space-y-6">
                  <div className="bg-gradient-to-br from-slate-800/60 to-slate-800/40 rounded-xl p-5 border border-slate-700/50 shadow-lg">
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2 text-lg">
                      <span className="text-green-400 text-xl">✓</span> 
                      <span>Data Loaded</span>
                    </h3>
                    <div className="space-y-3">
                      {stats.sections.map((section, i) => {
                        const sectionData = coordinateData?.filter(d => d.section === section) || []
                        return (
                          <div 
                            key={i} 
                            className="flex justify-between items-center py-3 px-4 bg-slate-900/50 rounded-lg border border-slate-700/30 hover:border-slate-600/50 transition-all"
                          >
                            <span className="text-slate-200 font-medium">{section}</span>
                            <span className="text-blue-400 font-mono text-sm bg-blue-500/10 px-3 py-1 rounded-full">
                              {sectionData.length} pts
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-slate-800/60 to-slate-800/40 rounded-xl p-5 border border-slate-700/50 shadow-lg">
                    <h3 className="text-white font-semibold mb-4 text-lg">Specifications</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center py-2 px-4 bg-slate-900/50 rounded-lg">
                        <span className="text-slate-400">Total Length</span>
                        <span className="text-slate-100 font-semibold">81.2 cm</span>
                      </div>
                      <div className="flex justify-between items-center py-2 px-4 bg-slate-900/50 rounded-lg">
                        <span className="text-slate-400">Max Diameter</span>
                        <span className="text-slate-100 font-semibold">19.1 cm</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {!stats && (
                <div className="mt-8 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/40 rounded-xl p-5 shadow-lg">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">👆</span>
                    <div>
                      <p className="text-blue-200 font-medium mb-1">Get Started</p>
                      <p className="text-blue-300/80 text-sm">
                        Upload a CSV file to visualize your airship design and analyze its aerodynamic properties
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Left Sidebar Toggle Button */}
          <button
            onClick={() => setLeftSidebarOpen(!leftSidebarOpen)}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-slate-800/90 hover:bg-slate-700/90 backdrop-blur-xl rounded-full p-3 border border-slate-700/50 shadow-xl transition-all hover:scale-110 group"
            style={{ left: leftSidebarOpen ? '400px' : '20px' }}
          >
            <svg 
              className={`w-5 h-5 text-slate-300 transition-transform ${leftSidebarOpen ? '' : 'rotate-180'}`}
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Center - 3D Visualization */}
          <div className="flex-1 relative bg-slate-900/20 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden">
            <AirshipScene 
              coordinateData={coordinateData}
              flowVelocity={flowVelocity}
              flowAngleOfAttack={flowAngleOfAttack}
              showFlowParticles={showFlowParticles}
              showStreamlines={showStreamlines}
              showSmoke={showSmoke}
              suctionPoint={suctionPoint}
              ejectionPoint={ejectionPoint}
              showControlPoints={showControlPoints}
            />
            
            {/* Flow Visualization Controls */}
            <div className="absolute top-6 left-6 bg-slate-900/90 backdrop-blur-xl rounded-xl p-5 border border-slate-700/50 shadow-2xl">
              <h4 className="text-white font-semibold mb-3 text-sm flex items-center gap-2">
                <span className="text-cyan-400">🌊</span>
                <span>Flow Visualization</span>
              </h4>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={showSmoke}
                    onChange={(e) => setShowSmoke(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-blue-500 focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-slate-300 text-sm group-hover:text-slate-100 transition-colors font-medium">
                    💨 Smoke Trails (Recommended)
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={showFlowParticles}
                    onChange={(e) => setShowFlowParticles(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-blue-500 focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-slate-300 text-sm group-hover:text-slate-100 transition-colors">
                    Flow Particles
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={showStreamlines}
                    onChange={(e) => setShowStreamlines(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-blue-500 focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-slate-300 text-sm group-hover:text-slate-100 transition-colors">
                    Streamlines
                  </span>
                </label>
                <div className="pt-2 border-t border-slate-700/50">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={showControlPoints}
                      onChange={(e) => setShowControlPoints(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-green-500 focus:ring-2 focus:ring-green-500"
                    />
                    <span className="text-slate-300 text-sm group-hover:text-slate-100 transition-colors font-medium">
                      🎯 Control Points
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* 3D Controls Help */}
            <div className="absolute bottom-6 left-6 bg-slate-900/90 backdrop-blur-xl rounded-xl p-5 border border-slate-700/50 shadow-2xl">
              <h4 className="text-white font-semibold mb-3 text-sm flex items-center gap-2">
                <span className="text-blue-400">🎮</span>
                <span>3D Controls</span>
              </h4>
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700">
                    <span className="text-slate-400 text-xs">🖱️</span>
                  </div>
                  <span className="text-slate-300">Left-click + drag to <span className="text-blue-400 font-medium">rotate</span></span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700">
                    <span className="text-slate-400 text-xs">🖱️</span>
                  </div>
                  <span className="text-slate-300">Right-click + drag to <span className="text-purple-400 font-medium">pan</span></span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700">
                    <span className="text-slate-400 text-xs">⚙️</span>
                  </div>
                  <span className="text-slate-300">Scroll wheel to <span className="text-green-400 font-medium">zoom</span></span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar Toggle Button */}
          <button
            onClick={() => setRightSidebarOpen(!rightSidebarOpen)}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-slate-800/90 hover:bg-slate-700/90 backdrop-blur-xl rounded-full p-3 border border-slate-700/50 shadow-xl transition-all hover:scale-110 group"
            style={{ right: rightSidebarOpen ? '436px' : '20px' }}
          >
            <svg 
              className={`w-5 h-5 text-slate-300 transition-transform ${rightSidebarOpen ? 'rotate-180' : ''}`}
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Right Sidebar - Aerodynamics & Flow Control */}
          <div 
            className={`
              bg-slate-900/40 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden
              transition-all duration-300 ease-in-out
              ${rightSidebarOpen ? 'w-[420px]' : 'w-0'}
            `}
          >
            <div className={`h-full flex flex-col ${rightSidebarOpen ? 'opacity-100' : 'opacity-0'}`}>
              {/* Tab Switcher */}
              <div className="flex gap-2 p-4 border-b border-slate-700/50">
                <button
                  onClick={() => setActiveRightTab('aerodynamics')}
                  className={`
                    flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-all
                    ${activeRightTab === 'aerodynamics'
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
                    }
                  `}
                >
                  📊 Aerodynamics
                </button>
                <button
                  onClick={() => setActiveRightTab('flowcontrol')}
                  className={`
                    flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-all
                    ${activeRightTab === 'flowcontrol'
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
                    }
                  `}
                >
                  🎯 Flow Control
                </button>
              </div>

              {/* Tab Content */}
              <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
                {activeRightTab === 'aerodynamics' ? (
                  <AerodynamicsPanel onFlowParamsChange={handleFlowParamsChange} />
                ) : (
                  <SuctionEjectionOptimizer 
                    coordinateData={coordinateData}
                    velocity={flowVelocity}
                    angleOfAttack={flowAngleOfAttack}
                    onControlPointsChange={(suction, ejection) => {
                      setSuctionPoint(suction)
                      setEjectionPoint(ejection)
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
