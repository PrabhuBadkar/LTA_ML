"""
Analysis API endpoints
Handles aerodynamic analysis and calculations
"""

from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from app.utils.aerodynamics import (
    calculate_aerodynamics,
    calculate_performance_curve,
    calculate_aoa_curve
)

router = APIRouter()


@router.get("/")
async def get_analysis_info():
    """Get available analysis methods"""
    return {
        "available_analyses": [
            "aerodynamics",
            "performance_curve",
            "aoa_curve",
            "drag_coefficient",
            "lift_coefficient",
        ],
        "status": "ready",
        "description": "Aerodynamic analysis based on Modified GNVR research"
    }


@router.post("/aerodynamics")
async def calculate_aerodynamic_properties(
    velocity: float = Query(..., description="Flow velocity in m/s", ge=0, le=100),
    angle_of_attack: float = Query(0.0, description="Angle of attack in degrees", ge=-20, le=20),
    altitude: float = Query(0.0, description="Altitude in meters", ge=0, le=10000)
):
    """
    Calculate complete aerodynamic properties
    
    Parameters:
    - velocity: Flow velocity (m/s)
    - angle_of_attack: Angle of attack (degrees)
    - altitude: Altitude (meters)
    
    Returns:
    - Complete aerodynamic analysis including coefficients and forces
    """
    try:
        results = calculate_aerodynamics(velocity, angle_of_attack, altitude)
        return {
            "inputs": {
                "velocity": velocity,
                "angle_of_attack": angle_of_attack,
                "altitude": altitude
            },
            "results": results
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/drag")
async def calculate_drag(
    velocity: float = Query(..., description="Flow velocity in m/s"),
    angle_of_attack: float = Query(0.0, description="Angle of attack in degrees")
):
    """Calculate drag coefficient and force"""
    try:
        results = calculate_aerodynamics(velocity, angle_of_attack)
        return {
            "velocity": velocity,
            "angle_of_attack": angle_of_attack,
            "drag_coefficient": results["drag_coefficient"],
            "drag_force": results["drag_force"],
            "reynolds_number": results["reynolds_number"],
            "dynamic_pressure": results["dynamic_pressure"]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/lift")
async def calculate_lift(
    velocity: float = Query(..., description="Flow velocity in m/s"),
    angle_of_attack: float = Query(..., description="Angle of attack in degrees")
):
    """Calculate lift coefficient and force"""
    try:
        results = calculate_aerodynamics(velocity, angle_of_attack)
        return {
            "velocity": velocity,
            "angle_of_attack": angle_of_attack,
            "lift_coefficient": results["lift_coefficient"],
            "lift_force": results["lift_force"],
            "lift_to_drag_ratio": results["lift_to_drag_ratio"]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/performance-curve")
async def get_performance_curve(
    min_velocity: float = Query(5.0, description="Minimum velocity in m/s"),
    max_velocity: float = Query(50.0, description="Maximum velocity in m/s"),
    step: float = Query(5.0, description="Velocity step in m/s"),
    angle_of_attack: float = Query(0.0, description="Angle of attack in degrees"),
    altitude: float = Query(0.0, description="Altitude in meters")
):
    """
    Calculate performance curve over a range of velocities
    
    Returns aerodynamic properties at multiple velocities for analysis
    """
    try:
        import numpy as np
        velocities = np.arange(min_velocity, max_velocity + step, step).tolist()
        results = calculate_performance_curve(velocities, angle_of_attack, altitude)
        
        return {
            "velocities": velocities,
            "angle_of_attack": angle_of_attack,
            "altitude": altitude,
            "results": results
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/aoa-curve")
async def get_aoa_curve(
    velocity: float = Query(..., description="Flow velocity in m/s"),
    min_aoa: float = Query(-12.0, description="Minimum angle of attack in degrees"),
    max_aoa: float = Query(12.0, description="Maximum angle of attack in degrees"),
    step: float = Query(1.0, description="AOA step in degrees"),
    altitude: float = Query(0.0, description="Altitude in meters")
):
    """
    Calculate performance curve over a range of angles of attack
    
    Returns aerodynamic properties at multiple AOA for analysis
    """
    try:
        import numpy as np
        angles = np.arange(min_aoa, max_aoa + step, step).tolist()
        results = calculate_aoa_curve(velocity, angles, altitude)
        
        return {
            "velocity": velocity,
            "angles_of_attack": angles,
            "altitude": altitude,
            "results": results
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/reynolds-number")
async def calculate_reynolds(
    velocity: float = Query(..., description="Flow velocity in m/s"),
    altitude: float = Query(0.0, description="Altitude in meters")
):
    """Calculate Reynolds number for given conditions"""
    try:
        results = calculate_aerodynamics(velocity, 0.0, altitude)
        return {
            "velocity": velocity,
            "altitude": altitude,
            "reynolds_number": results["reynolds_number"],
            "flow_regime": get_flow_regime(results["reynolds_number"])
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


def get_flow_regime(reynolds_number: float) -> str:
    """Determine flow regime based on Reynolds number"""
    if reynolds_number < 2300:
        return "laminar"
    elif reynolds_number < 4000:
        return "transitional"
    else:
        return "turbulent"
