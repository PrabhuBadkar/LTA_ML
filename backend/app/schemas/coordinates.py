"""
Pydantic schemas for coordinate data
"""

from pydantic import BaseModel
from typing import List, Dict, Any


class CoordinatePoint(BaseModel):
    """Single coordinate point"""
    section: str
    x_cm: float
    y_cm: float


class CoordinateSection(BaseModel):
    """Section of coordinates"""
    name: str
    points: List[CoordinatePoint]
    x_range: tuple[float, float]
    formula: str


class SectionVerification(BaseModel):
    """Verification result for a section"""
    points: int
    max_difference: float
    mean_difference: float
    within_tolerance: bool
    x_range: List[float]


class VerificationResult(BaseModel):
    """Overall verification result"""
    sections: Dict[str, Any]
    overall_pass: bool
    tolerance: float
