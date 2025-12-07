"""
Coordinates API endpoints
Handles airship coordinate data and verification
"""

from fastapi import APIRouter, HTTPException
from typing import List
import pandas as pd
import numpy as np
from app.core.config import settings
from app.schemas.coordinates import CoordinatePoint, CoordinateSection, VerificationResult

router = APIRouter()


@router.get("/", response_model=List[CoordinatePoint])
async def get_all_coordinates():
    """Get all airship coordinates"""
    try:
        df = pd.read_csv(settings.COORDINATES_FILE)
        coordinates = [
            CoordinatePoint(
                section=row['Section'],
                x_cm=row['X_cm'],
                y_cm=row['Y_cm']
            )
            for _, row in df.iterrows()
        ]
        return coordinates
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/section/{section_name}", response_model=List[CoordinatePoint])
async def get_section_coordinates(section_name: str):
    """Get coordinates for a specific section"""
    try:
        df = pd.read_csv(settings.COORDINATES_FILE)
        section_df = df[df['Section'].str.upper() == section_name.upper()]
        
        if section_df.empty:
            raise HTTPException(status_code=404, detail=f"Section {section_name} not found")
        
        coordinates = [
            CoordinatePoint(
                section=row['Section'],
                x_cm=row['X_cm'],
                y_cm=row['Y_cm']
            )
            for _, row in section_df.iterrows()
        ]
        return coordinates
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/verify", response_model=VerificationResult)
async def verify_coordinates(tolerance: float = 0.01):
    """Verify coordinates against mathematical formulas"""
    try:
        df = pd.read_csv(settings.COORDINATES_FILE)
        
        results = {}
        for section in ['ELLIPSE', 'CYLINDER', 'CIRCLE', 'PARABOLA']:
            section_data = df[df['Section'] == section]
            
            if len(section_data) == 0:
                continue
            
            x_values = section_data['X_cm'].values
            y_csv = section_data['Y_cm'].values
            
            # Calculate expected values based on formula
            if section == 'ELLIPSE':
                y_formula = (5/2.5) * np.sqrt(settings.DMAX * x_values - x_values**2)
            elif section == 'CYLINDER':
                y_formula = np.full_like(x_values, settings.DMAX / 2)
            elif section == 'CIRCLE':
                offset = 1.25 * settings.DMAX + settings.A_PARAM * settings.DMAX
                y_formula = np.sqrt(16 * settings.DMAX**2 - (x_values - offset)**2) - 3.5 * settings.DMAX
            elif section == 'PARABOLA':
                y_formula = 0.137 * settings.DMAX * np.sqrt(settings.L - x_values)
            
            # Calculate differences
            differences = np.abs(y_csv - y_formula)
            max_diff = float(np.max(differences))
            mean_diff = float(np.mean(differences))
            within_tolerance = bool(np.all(differences <= tolerance))
            
            results[section] = {
                'points': len(section_data),
                'max_difference': max_diff,
                'mean_difference': mean_diff,
                'within_tolerance': within_tolerance,
                'x_range': [float(x_values.min()), float(x_values.max())]
            }
        
        all_pass = all(r['within_tolerance'] for r in results.values())
        
        return VerificationResult(
            sections=results,
            overall_pass=all_pass,
            tolerance=tolerance
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/mesh")
async def generate_3d_mesh(n_theta: int = 100):
    """Generate 3D mesh data for visualization"""
    try:
        df = pd.read_csv(settings.COORDINATES_FILE)
        
        x_profile = df['X_cm'].values
        r_profile = df['Y_cm'].values
        sections = df['Section'].values
        
        # Create angular divisions
        theta = np.linspace(0, 2*np.pi, n_theta)
        
        # Create mesh grids
        X = np.outer(x_profile, np.ones(n_theta))
        Y = np.outer(r_profile, np.cos(theta))
        Z = np.outer(r_profile, np.sin(theta))
        
        return {
            "x": X.tolist(),
            "y": Y.tolist(),
            "z": Z.tolist(),
            "sections": sections.tolist(),
            "n_points": len(x_profile),
            "n_theta": n_theta
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
