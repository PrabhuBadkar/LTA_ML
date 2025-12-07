import { useState, useRef } from 'react'

interface CSVUploaderProps {
  onDataLoaded: (data: Array<{ section: string; x_cm: number; y_cm: number }>) => void;
}

export default function CSVUploader({ onDataLoaded }: CSVUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const parseCSV = (text: string) => {
    const lines = text.trim().split('\n')
    const data: Array<{ section: string; x_cm: number; y_cm: number }> = []
    
    // Skip header row
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim()
      if (!line) continue
      
      const [section, x_cm, y_cm] = line.split(',')
      
      if (section && x_cm && y_cm) {
        data.push({
          section: section.trim(),
          x_cm: parseFloat(x_cm.trim()),
          y_cm: parseFloat(y_cm.trim())
        })
      }
    }
    
    return data
  }

  const handleFile = (file: File) => {
    if (!file.name.endsWith('.csv')) {
      setError('Please upload a CSV file')
      return
    }

    setFileName(file.name)
    setError(null)

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string
        const data = parseCSV(text)
        
        if (data.length === 0) {
          setError('No valid data found in CSV')
          return
        }
        
        onDataLoaded(data)
      } catch (err) {
        setError('Error parsing CSV file')
        console.error(err)
      }
    }
    reader.readAsText(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const file = e.dataTransfer.files[0]
    if (file) {
      handleFile(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFile(file)
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div>
      <h3 className="text-white font-semibold mb-4 text-lg flex items-center gap-2">
        <span className="text-cyan-400 text-xl">📁</span>
        <span>Upload Coordinates</span>
      </h3>
      
      <div
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`
          relative border-2 border-dashed rounded-xl p-8 cursor-pointer transition-all duration-300
          ${isDragging 
            ? 'border-blue-500 bg-blue-500/20 scale-105 shadow-lg shadow-blue-500/20' 
            : fileName
            ? 'border-green-500 bg-green-500/10 hover:bg-green-500/15 shadow-lg shadow-green-500/10'
            : 'border-slate-600 hover:border-slate-500 bg-slate-800/30 hover:bg-slate-800/50 hover:shadow-lg'
          }
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleFileInput}
          className="hidden"
        />
        
        <div className="text-center">
          {fileName ? (
            <>
              <div className="w-16 h-16 mx-auto mb-4 bg-green-500/20 rounded-full flex items-center justify-center border-2 border-green-500/50">
                <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-green-400 font-semibold mb-1">{fileName}</p>
              <p className="text-xs text-slate-500">Click to change file</p>
            </>
          ) : (
            <>
              <div className="w-16 h-16 mx-auto mb-4 bg-slate-700/50 rounded-full flex items-center justify-center border-2 border-slate-600">
                <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <p className="text-slate-200 font-medium mb-1">
                <span className="text-blue-400">Click to upload</span> or drag & drop
              </p>
              <p className="text-xs text-slate-500">CSV file with airship coordinates</p>
            </>
          )}
        </div>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-300 text-sm flex items-start gap-3 shadow-lg">
          <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      <div className="mt-4">
        <details className="cursor-pointer group">
          <summary className="text-xs text-slate-500 hover:text-slate-400 transition-colors flex items-center gap-2">
            <svg className="w-4 h-4 transition-transform group-open:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span>Expected format</span>
          </summary>
          <pre className="mt-3 bg-slate-900/70 p-4 rounded-lg text-slate-400 overflow-x-auto text-xs border border-slate-700/50 font-mono">
Section,X_cm,Y_cm
ELLIPSE,0,0
ELLIPSE,0.1,0.873
CYLINDER,23.9,9.55
...
          </pre>
        </details>
      </div>
    </div>
  )
}
