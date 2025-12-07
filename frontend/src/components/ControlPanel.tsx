import { useState } from 'react'

interface ControlPanelProps {
  onSettingsChange?: (settings: any) => void;
}

export default function ControlPanel({ onSettingsChange }: ControlPanelProps) {
  const [wireframe, setWireframe] = useState(false)
  const [showGrid, setShowGrid] = useState(true)
  const [showAxes, setShowAxes] = useState(true)
  const [color, setColor] = useState('#3b82f6')
  const [opacity, setOpacity] = useState(0.9)

  const handleChange = (key: string, value: any) => {
    const settings = { wireframe, showGrid, showAxes, color, opacity, [key]: value }
    onSettingsChange?.(settings)
  }

  return (
    <div className="bg-slate-900/80 backdrop-blur-sm rounded-lg p-4 border border-slate-700">
      <h3 className="text-white font-semibold mb-4">Display Settings</h3>
      
      <div className="space-y-4">
        {/* Wireframe Toggle */}
        <div className="flex items-center justify-between">
          <label className="text-slate-300 text-sm">Wireframe</label>
          <button
            onClick={() => {
              setWireframe(!wireframe)
              handleChange('wireframe', !wireframe)
            }}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              wireframe ? 'bg-blue-600' : 'bg-slate-700'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                wireframe ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Grid Toggle */}
        <div className="flex items-center justify-between">
          <label className="text-slate-300 text-sm">Show Grid</label>
          <button
            onClick={() => {
              setShowGrid(!showGrid)
              handleChange('showGrid', !showGrid)
            }}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              showGrid ? 'bg-blue-600' : 'bg-slate-700'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                showGrid ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Axes Toggle */}
        <div className="flex items-center justify-between">
          <label className="text-slate-300 text-sm">Show Axes</label>
          <button
            onClick={() => {
              setShowAxes(!showAxes)
              handleChange('showAxes', !showAxes)
            }}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              showAxes ? 'bg-blue-600' : 'bg-slate-700'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                showAxes ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Color Picker */}
        <div>
          <label className="text-slate-300 text-sm block mb-2">Color</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={color}
              onChange={(e) => {
                setColor(e.target.value)
                handleChange('color', e.target.value)
              }}
              className="w-12 h-8 rounded cursor-pointer border border-slate-600"
            />
            <span className="text-slate-400 text-xs font-mono">{color}</span>
          </div>
        </div>

        {/* Opacity Slider */}
        <div>
          <label className="text-slate-300 text-sm block mb-2">
            Opacity: {Math.round(opacity * 100)}%
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={opacity}
            onChange={(e) => {
              setOpacity(parseFloat(e.target.value))
              handleChange('opacity', parseFloat(e.target.value))
            }}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
          />
        </div>
      </div>
    </div>
  )
}
