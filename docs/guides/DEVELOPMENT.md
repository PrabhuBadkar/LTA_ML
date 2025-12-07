# Development Guide

This guide provides best practices, tips, and recommendations for developing the LTA_ML project.

---

## 🏗️ Architecture Overview

### Frontend Architecture

```
frontend/src/
├── components/       # Reusable React components
│   ├── AirshipModel.tsx
│   ├── ControlPanel.tsx
│   └── DataVisualization.tsx
├── scenes/          # Three.js 3D scenes
│   └── AirshipScene.tsx
├── hooks/           # Custom React hooks
│   ├── useAirshipData.ts
│   └── useAPI.ts
├── utils/           # Utility functions
│   ├── geometry.ts
│   └── calculations.ts
└── api/             # API client
    └── client.ts
```

### Backend Architecture

```
backend/app/
├── api/             # API endpoints (routes)
│   ├── coordinates.py
│   ├── analysis.py
│   └── models.py
├── core/            # Core configuration
│   └── config.py
├── schemas/         # Pydantic models
│   └── coordinates.py
├── models/          # ML models
│   └── predictor.py
└── utils/           # Utility functions
    └── calculations.py
```

---

## 💡 Development Best Practices

### Frontend Development

#### 1. Component Structure

```typescript
// Good: Functional component with TypeScript
interface AirshipModelProps {
  data: CoordinateData;
  color?: string;
  wireframe?: boolean;
}

export default function AirshipModel({ 
  data, 
  color = '#3b82f6', 
  wireframe = false 
}: AirshipModelProps) {
  // Component logic
}
```

#### 2. Custom Hooks

Create custom hooks for reusable logic:

```typescript
// hooks/useAirshipData.ts
export function useAirshipData() {
  const [data, setData] = useState<CoordinateData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  return { data, loading, error };
}
```

#### 3. API Client

Create a centralized API client:

```typescript
// api/client.ts
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const coordinatesAPI = {
  getAll: () => api.get('/api/coordinates/'),
  getSection: (name: string) => api.get(`/api/coordinates/section/${name}`),
  verify: (tolerance?: number) => api.get('/api/coordinates/verify', { params: { tolerance } }),
  getMesh: (nTheta?: number) => api.get('/api/coordinates/mesh', { params: { n_theta: nTheta } }),
};
```

### Backend Development

#### 1. API Endpoint Structure

```python
# Good: Clear, documented endpoint
@router.get("/section/{section_name}", response_model=List[CoordinatePoint])
async def get_section_coordinates(section_name: str):
    """
    Get coordinates for a specific section.
    
    Args:
        section_name: Name of the section (ELLIPSE, CYLINDER, CIRCLE, PARABOLA)
    
    Returns:
        List of coordinate points for the section
    
    Raises:
        HTTPException: If section not found
    """
    # Implementation
```

#### 2. Pydantic Models

Use Pydantic for data validation:

```python
# schemas/coordinates.py
from pydantic import BaseModel, Field

class CoordinatePoint(BaseModel):
    """Single coordinate point"""
    section: str = Field(..., description="Section name")
    x_cm: float = Field(..., ge=0, le=81.2, description="X coordinate in cm")
    y_cm: float = Field(..., ge=0, description="Y coordinate (radius) in cm")
    
    class Config:
        json_schema_extra = {
            "example": {
                "section": "ELLIPSE",
                "x_cm": 10.5,
                "y_cm": 7.2
            }
        }
```

#### 3. Error Handling

```python
from fastapi import HTTPException

try:
    # Your code
    result = process_data()
except ValueError as e:
    raise HTTPException(status_code=400, detail=f"Invalid input: {str(e)}")
except FileNotFoundError:
    raise HTTPException(status_code=404, detail="Data file not found")
except Exception as e:
    raise HTTPException(status_code=500, detail=f"Internal error: {str(e)}")
```

---

## 🎨 UI/UX Recommendations

### Three.js Best Practices

1. **Performance Optimization**
   ```typescript
   // Use useMemo for expensive calculations
   const geometry = useMemo(() => {
     return generateGeometry(data);
   }, [data]);
   
   // Use useRef for objects that don't need re-renders
   const meshRef = useRef<Mesh>(null);
   ```

2. **Lighting**
   ```typescript
   // Good lighting setup
   <ambientLight intensity={0.5} />
   <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
   <pointLight position={[-10, -10, -5]} intensity={0.5} />
   ```

3. **Camera Controls**
   ```typescript
   <OrbitControls
     enableDamping
     dampingFactor={0.05}
     minDistance={50}
     maxDistance={500}
     maxPolarAngle={Math.PI}
   />
   ```

### UI Components

Consider adding these components:

1. **Data Panel** - Display airship specifications
2. **Analysis Dashboard** - Show aerodynamic data
3. **Control Panel** - Interactive controls (using Leva)
4. **Charts** - Plotly charts for data visualization
5. **Export Options** - Save images/data

---

## 🧪 Testing

### Frontend Testing

```bash
# Install testing dependencies
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest

# Run tests
npm test
```

Example test:
```typescript
import { render, screen } from '@testing-library/react';
import AirshipModel from './AirshipModel';

describe('AirshipModel', () => {
  it('renders without crashing', () => {
    render(<AirshipModel data={mockData} />);
    expect(screen.getByRole('canvas')).toBeInTheDocument();
  });
});
```

### Backend Testing

```python
# tests/test_coordinates.py
import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_get_coordinates():
    response = client.get("/api/coordinates/")
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_verify_coordinates():
    response = client.get("/api/coordinates/verify")
    assert response.status_code == 200
    assert "overall_pass" in response.json()
```

---

## 🚀 Performance Optimization

### Frontend

1. **Code Splitting**
   ```typescript
   // Lazy load components
   const DataVisualization = lazy(() => import('./components/DataVisualization'));
   ```

2. **Memoization**
   ```typescript
   const MemoizedAirship = memo(AirshipModel);
   ```

3. **Three.js Optimization**
   - Use `BufferGeometry` instead of `Geometry`
   - Limit polygon count
   - Use texture atlases
   - Implement LOD (Level of Detail)

### Backend

1. **Caching**
   ```python
   from functools import lru_cache
   
   @lru_cache(maxsize=128)
   def expensive_calculation(x: float) -> float:
       # Cached result
       return result
   ```

2. **Async Operations**
   ```python
   @router.get("/data")
   async def get_data():
       # Use async for I/O operations
       data = await fetch_data_async()
       return data
   ```

---

## 📊 ML Model Development

### Workflow

1. **Experimentation** (Jupyter Notebooks)
   ```bash
   cd ml-models/notebooks
   jupyter notebook
   ```

2. **Training Scripts**
   ```python
   # ml-models/training/train_drag_model.py
   import pandas as pd
   from sklearn.model_selection import train_test_split
   from sklearn.ensemble import RandomForestRegressor
   
   # Load data
   data = pd.read_csv('../../data/processed/training_data.csv')
   
   # Train model
   model = RandomForestRegressor()
   model.fit(X_train, y_train)
   
   # Save model
   joblib.dump(model, '../saved_models/drag_predictor.pkl')
   ```

3. **Integration**
   ```python
   # backend/app/models/predictor.py
   import joblib
   
   class DragPredictor:
       def __init__(self):
           self.model = joblib.load('../../ml-models/saved_models/drag_predictor.pkl')
       
       def predict(self, features):
           return self.model.predict(features)
   ```

---

## 🔧 Useful Tools & Libraries

### Frontend

- **@react-three/drei** - Helpers for React Three Fiber
- **leva** - GUI controls
- **zustand** - State management
- **react-query** - Data fetching
- **framer-motion** - Animations
- **recharts** - Charts

### Backend

- **pydantic** - Data validation
- **sqlalchemy** - Database ORM (if needed)
- **celery** - Background tasks
- **redis** - Caching
- **mlflow** - ML experiment tracking

### Development

- **Postman** - API testing
- **React DevTools** - React debugging
- **Redux DevTools** - State debugging
- **Python Debugger** - Backend debugging

---

## 📝 Code Style

### Frontend (TypeScript/React)

```typescript
// Use ESLint and Prettier
// .eslintrc.json configuration

{
  "extends": [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:@typescript-eslint/recommended"
  ]
}
```

### Backend (Python)

```python
# Use Black and Ruff
# pyproject.toml configuration

[tool.black]
line-length = 100
target-version = ['py310']

[tool.ruff]
line-length = 100
select = ["E", "F", "I"]
```

---

## 🐛 Debugging Tips

### Frontend

1. **React DevTools** - Inspect component tree
2. **Console logging**
   ```typescript
   console.log('Data:', data);
   console.table(coordinates);
   ```
3. **Network tab** - Check API calls
4. **Three.js Inspector** - Debug 3D scenes

### Backend

1. **FastAPI auto-docs** - Test endpoints at `/api/docs`
2. **Print debugging**
   ```python
   print(f"Processing {len(data)} points")
   ```
3. **Python debugger**
   ```python
   import pdb; pdb.set_trace()
   ```
4. **Logging**
   ```python
   import logging
   logging.info("Processing started")
   ```

---

## 🎯 Next Features to Implement

### High Priority

1. **Complete 3D Model** - Load actual CSV data into Three.js
2. **Interactive Controls** - Angle of attack, velocity controls
3. **Data Visualization** - Charts for aerodynamic data
4. **Coordinate Verification UI** - Display verification results

### Medium Priority

1. **ML Models** - Drag/lift prediction
2. **Export Functionality** - Save images, data
3. **Comparison Tool** - Compare different configurations
4. **Animation** - Flow visualization

### Low Priority

1. **User Authentication** - If needed
2. **Database Integration** - Store results
3. **Real-time Collaboration** - Multiple users
4. **Mobile Responsive** - Touch controls

---

## 📚 Learning Resources

### Three.js
- [Three.js Documentation](https://threejs.org/docs/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/)
- [Three.js Journey](https://threejs-journey.com/)

### FastAPI
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Pydantic Documentation](https://docs.pydantic.dev/)

### Machine Learning
- [Scikit-learn Documentation](https://scikit-learn.org/)
- [TensorFlow Tutorials](https://www.tensorflow.org/tutorials)

---

Happy coding! 🚀
