# Getting Started with LTA_ML

This guide will help you set up and run the LTA_ML project on your local machine.

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

### Required Software

1. **Python 3.10 or higher**
   ```bash
   python3 --version
   ```
   Download from: https://www.python.org/downloads/

2. **Node.js 18 or higher**
   ```bash
   node --version
   ```
   Download from: https://nodejs.org/

3. **npm (comes with Node.js)**
   ```bash
   npm --version
   ```

4. **Git**
   ```bash
   git --version
   ```

---

## 🚀 Quick Setup (Recommended)

### Option 1: Automated Setup

Run the setup script from the project root:

```bash
./scripts/setup.sh
```

This will:
- Create Python virtual environment
- Install all Python dependencies
- Install all Node.js dependencies

### Option 2: Manual Setup

If you prefer to set up manually, follow these steps:

#### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
# On Linux/Mac:
source venv/bin/activate
# On Windows:
# venv\Scripts\activate

# Install dependencies
pip install --upgrade pip
pip install -r requirements.txt
```

#### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
```

---

## 🏃 Running the Application

You need to run both the backend and frontend servers.

### Method 1: Using Scripts (Recommended)

**Terminal 1 - Backend:**
```bash
./scripts/start-backend.sh
```

**Terminal 2 - Frontend:**
```bash
./scripts/start-frontend.sh
```

### Method 2: Manual Start

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
python main.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

---

## 🌐 Accessing the Application

Once both servers are running:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/api/docs
- **Alternative API Docs**: http://localhost:8000/api/redoc

---

## 📁 Project Structure Overview

```
LTA_ML/
├── frontend/          # React + Three.js application
├── backend/           # FastAPI Python server
├── ml-models/         # Machine learning models
├── data/              # Data files
│   ├── coordinates/   # Airship coordinate data
│   └── research/      # Research documentation
├── docs/              # Documentation
└── scripts/           # Utility scripts
```

---

## 🔧 Development Workflow

### Making Changes

1. **Frontend Changes**
   - Edit files in `frontend/src/`
   - Changes auto-reload in browser (Hot Module Replacement)

2. **Backend Changes**
   - Edit files in `backend/app/`
   - Server auto-reloads (FastAPI reload mode)

### Testing Your Changes

**Backend Tests:**
```bash
cd backend
source venv/bin/activate
pytest
```

**Frontend Tests:**
```bash
cd frontend
npm test
```

---

## 📊 Exploring the API

### Using Swagger UI

1. Start the backend server
2. Open http://localhost:8000/api/docs
3. Try out the endpoints interactively

### Example API Calls

**Get all coordinates:**
```bash
curl http://localhost:8000/api/coordinates/
```

**Verify coordinates:**
```bash
curl http://localhost:8000/api/coordinates/verify
```

**Get 3D mesh data:**
```bash
curl http://localhost:8000/api/coordinates/mesh?n_theta=100
```

---

## 🎨 Frontend Features

### 3D Visualization Controls

- **Rotate**: Left-click and drag
- **Pan**: Right-click and drag
- **Zoom**: Scroll wheel
- **Reset View**: Double-click

### UI Controls (Leva Panel)

The control panel on the right allows you to:
- Toggle auto-rotation
- Switch to wireframe mode
- Change airship color
- Adjust opacity
- Show/hide grid and axes

---

## 🐛 Troubleshooting

### Backend Issues

**Problem: "Module not found" error**
```bash
# Make sure virtual environment is activated
source backend/venv/bin/activate

# Reinstall dependencies
pip install -r backend/requirements.txt
```

**Problem: Port 8000 already in use**
```bash
# Find and kill the process
lsof -ti:8000 | xargs kill -9

# Or change the port in backend/main.py
```

### Frontend Issues

**Problem: "Cannot find module" error**
```bash
# Reinstall dependencies
cd frontend
rm -rf node_modules package-lock.json
npm install
```

**Problem: Port 3000 already in use**
```bash
# Vite will automatically use the next available port
# Or specify a different port:
npm run dev -- --port 3001
```

### Common Issues

**Problem: CORS errors in browser console**
- Make sure backend is running on port 8000
- Check `backend/app/core/config.py` ALLOWED_ORIGINS

**Problem: 3D model not showing**
- Check browser console for errors
- Ensure WebGL is supported in your browser
- Try a different browser (Chrome/Firefox recommended)

---

## 📚 Next Steps

1. **Explore the 3D Visualization**
   - Open http://localhost:3000
   - Interact with the airship model
   - Try different viewing angles

2. **Check the API Documentation**
   - Open http://localhost:8000/api/docs
   - Try the coordinate verification endpoint
   - Explore the 3D mesh generation

3. **Read the Research Documentation**
   - See `docs/research/AERODYNAMIC_STUDY_MODIFIED_GNVR.md`
   - Understand the mathematical formulas
   - Learn about the GNVR profile

4. **Start Development**
   - Add new features to the frontend
   - Implement ML models in the backend
   - Contribute to the project!

---

## 💡 Tips

- **Use two monitors** or split your screen to see both frontend and backend logs
- **Keep API docs open** for quick reference while developing
- **Use browser DevTools** to debug frontend issues
- **Check backend logs** for API errors and debugging info
- **Git commit often** to save your progress

---

## 🆘 Getting Help

If you encounter issues:

1. Check this guide's troubleshooting section
2. Review the API documentation
3. Check the project README
4. Look at the code comments
5. Create an issue on GitHub (if applicable)

---

## 🎯 What's Next?

Now that you have the project running, you can:

- **Customize the 3D visualization** in `frontend/src/components/AirshipModel.tsx`
- **Add new API endpoints** in `backend/app/api/`
- **Implement ML models** in `ml-models/`
- **Improve the UI** with new React components
- **Add data analysis** features

Happy coding! 🚀
