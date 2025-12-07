"""
LTA ML Backend - FastAPI Application
Main entry point for the Modified GNVR Airship API
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import coordinates, analysis, models, flow_control
from app.core.config import settings

app = FastAPI(
    title="LTA ML API",
    description="API for Modified GNVR Airship Aerodynamic Analysis",
    version="0.1.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(coordinates.router, prefix="/api/coordinates", tags=["coordinates"])
app.include_router(analysis.router, prefix="/api/analysis", tags=["analysis"])
app.include_router(models.router, prefix="/api/models", tags=["ml-models"])
app.include_router(flow_control.router, prefix="/api/flow-control", tags=["flow-control"])


@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "LTA ML API",
        "version": "0.1.0",
        "docs": "/api/docs",
    }


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
    )
