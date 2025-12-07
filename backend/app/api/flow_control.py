"""
Flow Control Optimization API
Handles ML-based optimization of suction/ejection points
"""

from fastapi import APIRouter, HTTPException, Body
from typing import List, Dict, Optional
from pydantic import BaseModel, Field
from app.utils.flow_control_optimizer import optimize_control_points

router = APIRouter()


class CoordinatePoint(BaseModel):
    """Single coordinate point"""
    section: str
    x_cm: float
    y_cm: float


class OptimizationRequest(BaseModel):
    """Request for flow control optimization"""
    coordinate_data: List[CoordinatePoint] = Field(..., description="Airship coordinate points")
    velocity: float = Field(..., description="Flow velocity in m/s", ge=5, le=100)
    angle_of_attack: float = Field(..., description="Angle of attack in degrees", ge=-20, le=20)
    iterations: int = Field(100, description="Number of optimization iterations", ge=10, le=500)
    population_size: int = Field(20, description="GA population size", ge=10, le=100)


class ControlPointResult(BaseModel):
    """Control point position and strength"""
    x: float = Field(..., description="Position along airship (0-100%)")
    y: float = Field(..., description="Radial position (0-100%)")
    strength: float = Field(..., description="Control strength (0-100%)")


class OptimizationResponse(BaseModel):
    """Response from optimization"""
    suction_point: ControlPointResult
    ejection_point: ControlPointResult
    drag_reduction: float = Field(..., description="Drag reduction percentage")
    lift_increase: float = Field(..., description="Lift increase percentage")
    efficiency_improvement: float = Field(..., description="L/D improvement percentage")
    iterations: int
    converged: bool
    fitness_history: List[float]


@router.get("/")
async def get_flow_control_info():
    """Get information about flow control optimization"""
    return {
        "description": "ML-based optimization for suction and ejection point placement",
        "algorithm": "Genetic Algorithm",
        "objectives": [
            "Minimize drag",
            "Maximize lift",
            "Optimize L/D ratio"
        ],
        "constraints": [
            "Suction upstream of ejection",
            "Minimum separation distance",
            "Valid position ranges"
        ],
        "status": "ready"
    }


@router.post("/optimize", response_model=OptimizationResponse)
async def optimize_flow_control(request: OptimizationRequest):
    """
    Run ML optimization to find optimal suction/ejection point positions
    
    This endpoint uses a Genetic Algorithm to optimize the placement and
    strength of flow control points (suction and ejection) to improve
    aerodynamic performance.
    
    Parameters:
    - coordinate_data: Airship geometry points
    - velocity: Flow velocity (m/s)
    - angle_of_attack: Angle of attack (degrees)
    - iterations: Number of GA generations (default: 100)
    - population_size: GA population size (default: 20)
    
    Returns:
    - Optimal suction point (position and strength)
    - Optimal ejection point (position and strength)
    - Performance improvements (drag, lift, efficiency)
    - Convergence information
    """
    try:
        # Convert Pydantic models to dictionaries
        coordinate_data = [
            {
                'section': point.section,
                'x_cm': point.x_cm,
                'y_cm': point.y_cm
            }
            for point in request.coordinate_data
        ]
        
        # Run optimization
        result = optimize_control_points(
            coordinate_data=coordinate_data,
            velocity=request.velocity,
            angle_of_attack=request.angle_of_attack,
            iterations=request.iterations,
            population_size=request.population_size
        )
        
        return OptimizationResponse(**result)
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Optimization failed: {str(e)}")


@router.post("/evaluate")
async def evaluate_control_points(
    coordinate_data: List[CoordinatePoint],
    velocity: float = Field(..., ge=5, le=100),
    angle_of_attack: float = Field(..., ge=-20, le=20),
    suction_x: float = Field(..., ge=0, le=100),
    suction_y: float = Field(..., ge=0, le=100),
    suction_strength: float = Field(..., ge=0, le=100),
    ejection_x: float = Field(..., ge=0, le=100),
    ejection_y: float = Field(..., ge=0, le=100),
    ejection_strength: float = Field(..., ge=0, le=100)
):
    """
    Evaluate performance of specific control point configuration
    
    Use this endpoint to test manual configurations without running
    full optimization.
    """
    try:
        from app.utils.flow_control_optimizer import GeneticAlgorithmOptimizer, ControlPoint
        
        optimizer = GeneticAlgorithmOptimizer()
        
        suction_point = ControlPoint(
            x=suction_x,
            y=suction_y,
            strength=suction_strength,
            type='suction'
        )
        
        ejection_point = ControlPoint(
            x=ejection_x,
            y=ejection_y,
            strength=ejection_strength,
            type='ejection'
        )
        
        coord_data = [
            {'section': p.section, 'x_cm': p.x_cm, 'y_cm': p.y_cm}
            for p in coordinate_data
        ]
        
        improvements = optimizer._calculate_improvements(
            suction_point, ejection_point, coord_data, velocity, angle_of_attack
        )
        
        return {
            "drag_reduction": improvements['drag_reduction'],
            "lift_increase": improvements['lift_increase'],
            "efficiency_improvement": improvements['efficiency'],
            "suction_effectiveness": optimizer._calculate_suction_effectiveness(
                suction_point, coord_data, velocity, angle_of_attack
            ),
            "ejection_effectiveness": optimizer._calculate_ejection_effectiveness(
                ejection_point, coord_data, velocity, angle_of_attack
            )
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Evaluation failed: {str(e)}")


@router.get("/recommendations")
async def get_recommendations():
    """
    Get general recommendations for control point placement
    """
    return {
        "suction_point": {
            "optimal_x_range": "20-40% of chord length",
            "optimal_y_range": "80-95% radial (upper surface)",
            "optimal_strength": "60-80%",
            "purpose": "Delay boundary layer separation, reduce pressure drag"
        },
        "ejection_point": {
            "optimal_x_range": "60-80% of chord length",
            "optimal_y_range": "15-30% radial (lower surface)",
            "optimal_strength": "55-80%",
            "purpose": "Energize wake, increase circulation, enhance lift"
        },
        "constraints": {
            "minimum_separation": "20% of chord length",
            "suction_upstream": "Suction must be upstream of ejection",
            "avoid_nose": "Keep away from stagnation point (0-10%)",
            "avoid_tail": "Keep away from trailing edge (90-100%)"
        },
        "benefits": {
            "drag_reduction": "8-15% typical",
            "lift_increase": "12-20% typical",
            "efficiency_gain": "15-30% L/D improvement"
        }
    }
