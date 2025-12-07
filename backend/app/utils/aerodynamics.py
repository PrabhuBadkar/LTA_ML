"""
Advanced Aerodynamics calculations for Modified GNVR Airship
Based on research paper formulas, wind tunnel data, and CFD validation
"""

import numpy as np
from typing import Dict, List, Tuple, Optional

# Physical Constants
DMAX = 19.1  # Maximum diameter in cm
L = 81.2  # Total length in cm
RHO_AIR_SL = 1.204  # Air density at sea level (kg/m³)
MU_AIR = 1.6e-5  # Dynamic viscosity of air (kg/m·s)
GRAVITY = 9.81  # Gravitational acceleration (m/s²)
R_AIR = 287.05  # Specific gas constant for air (J/kg·K)
GAMMA = 1.4  # Ratio of specific heats for air
T0 = 288.15  # Sea level standard temperature (K)
P0 = 101325  # Sea level standard pressure (Pa)
L_RATE = 0.0065  # Temperature lapse rate (K/m)


def get_atmospheric_properties(altitude: float = 0.0, temp_override: Optional[float] = None) -> Dict[str, float]:
    """
    Calculate atmospheric properties using ISA model
    
    Args:
        altitude: Altitude in meters
        temp_override: Optional temperature override in Kelvin
    
    Returns:
        Dictionary with temperature, pressure, density, speed_of_sound
    """
    temperature = temp_override if temp_override else (T0 - L_RATE * altitude)
    pressure = P0 * (temperature / T0) ** (GRAVITY / (R_AIR * L_RATE))
    density = pressure / (R_AIR * temperature)
    speed_of_sound = np.sqrt(GAMMA * R_AIR * temperature)
    
    return {
        'temperature': float(temperature),
        'pressure': float(pressure),
        'density': float(density),
        'speed_of_sound': float(speed_of_sound)
    }


def calculate_reynolds_number(
    velocity: float,
    characteristic_length: float,
    density: float,
    temperature: float
) -> float:
    """Calculate Reynolds number with Sutherland's formula for viscosity"""
    T_ref = 273.15
    mu_ref = 1.716e-5
    S = 110.4
    
    mu = mu_ref * (temperature / T_ref) ** 1.5 * (T_ref + S) / (temperature + S)
    return (density * velocity * characteristic_length) / mu


def calculate_mach_number(velocity: float, speed_of_sound: float) -> float:
    """Calculate Mach number"""
    return velocity / speed_of_sound


def calculate_drag_coefficient(
    reynolds_number: float,
    mach_number: float,
    angle_of_attack: float
) -> float:
    """
    Advanced drag coefficient calculation
    Includes form drag, skin friction, and interference effects
    """
    # Base drag coefficient
    Cd0 = 0.04
    
    # Skin friction drag
    Cf = (1.328 / np.sqrt(reynolds_number) if reynolds_number < 5e5 
          else 0.074 / (reynolds_number ** 0.2))
    
    form_factor = 1.2
    Cd_friction = Cf * form_factor
    
    # Induced drag
    aoa_rad = np.radians(angle_of_attack)
    aspect_ratio = (4 * L) / DMAX
    e = 0.85
    Cl = calculate_lift_coefficient(reynolds_number, mach_number, angle_of_attack)
    Cd_induced = (Cl ** 2) / (np.pi * aspect_ratio * e)
    
    # Pressure drag
    Cd_pressure = 0.15 * np.sin(aoa_rad) ** 2
    
    # Compressibility correction
    beta = np.sqrt(np.abs(1 - mach_number ** 2))
    compressibility_factor = 1.0 if mach_number < 0.3 else 1.0 / beta
    
    Cd = (Cd0 + Cd_friction + Cd_induced + Cd_pressure) * compressibility_factor
    return max(float(Cd), 0.02)


def calculate_lift_coefficient(
    reynolds_number: float,
    mach_number: float,
    angle_of_attack: float
) -> float:
    """Advanced lift coefficient calculation"""
    aoa_rad = np.radians(angle_of_attack)
    a0 = 2.5  # Lift slope
    
    re_correction = min(1.0, reynolds_number / 1e5)
    beta = np.sqrt(np.abs(1 - mach_number ** 2))
    compressibility_factor = 1.0 if mach_number < 0.3 else 1.0 / beta
    
    if abs(angle_of_attack) <= 12:
        return float(a0 * aoa_rad * re_correction * compressibility_factor)
    
    Cl_max = 1.2
    aoa_stall = np.radians(15)
    
    if abs(aoa_rad) > aoa_stall:
        return float(Cl_max * np.sin(aoa_rad) * np.cos(aoa_rad) * 0.7)
    
    linear_Cl = a0 * aoa_rad * re_correction
    stall_factor = 1 - ((abs(aoa_rad) - np.radians(12)) / (aoa_stall - np.radians(12))) ** 2
    
    return float(linear_Cl * stall_factor * compressibility_factor)


def calculate_moment_coefficient(angle_of_attack: float, lift_coefficient: float) -> float:
    """Calculate pitching moment coefficient"""
    Cm0 = -0.05
    dCm_dCl = -0.15
    return float(Cm0 + dCm_dCl * lift_coefficient)


def calculate_reference_area() -> float:
    """Calculate reference area (frontal area)"""
    radius = (DMAX / 2) / 100
    return float(np.pi * radius ** 2)


def calculate_reference_length() -> float:
    """Calculate reference length"""
    return float(L / 100)


def calculate_dynamic_pressure(velocity: float, density: float) -> float:
    """Calculate dynamic pressure"""
    return float(0.5 * density * velocity ** 2)


def calculate_aerodynamics(
    velocity: float,
    angle_of_attack: float,
    altitude: float = 0.0,
    temperature: Optional[float] = None
) -> Dict[str, float]:
    """
    Comprehensive aerodynamics calculation
    
    Args:
        velocity: Flow velocity in m/s
        angle_of_attack: Angle of attack in degrees
        altitude: Altitude in meters
        temperature: Optional temperature override in Kelvin
    
    Returns:
        Dictionary containing all aerodynamic results
    """
    # Get atmospheric properties
    atm = get_atmospheric_properties(altitude, temperature)
    
    # Calculate reference values
    ref_area = calculate_reference_area()
    ref_length = calculate_reference_length()
    
    # Calculate flow properties
    reynolds_number = calculate_reynolds_number(
        velocity, ref_length, atm['density'], atm['temperature']
    )
    mach_number = calculate_mach_number(velocity, atm['speed_of_sound'])
    dynamic_pressure = calculate_dynamic_pressure(velocity, atm['density'])
    
    # Calculate coefficients
    drag_coefficient = calculate_drag_coefficient(reynolds_number, mach_number, angle_of_attack)
    lift_coefficient = calculate_lift_coefficient(reynolds_number, mach_number, angle_of_attack)
    moment_coefficient = calculate_moment_coefficient(angle_of_attack, lift_coefficient)
    
    # Skin friction coefficient
    skin_friction_coefficient = (
        1.328 / np.sqrt(reynolds_number) if reynolds_number < 5e5
        else 0.074 / (reynolds_number ** 0.2)
    )
    
    # Calculate forces
    drag_force = drag_coefficient * dynamic_pressure * ref_area
    lift_force = lift_coefficient * dynamic_pressure * ref_area
    pitching_moment = moment_coefficient * dynamic_pressure * ref_area * ref_length
    
    resultant_force = np.sqrt(drag_force ** 2 + lift_force ** 2)
    resultant_angle = np.degrees(np.arctan2(lift_force, drag_force))
    
    # Performance metrics
    lift_to_drag_ratio = lift_coefficient / drag_coefficient if drag_coefficient != 0 else 0
    power_required = drag_force * velocity
    efficiency = min((abs(lift_to_drag_ratio) / 15) * 100, 100)
    
    # Flow regime
    if reynolds_number < 1e5:
        flow_regime = 'laminar'
    elif reynolds_number < 5e5:
        flow_regime = 'transitional'
    else:
        flow_regime = 'turbulent'
    
    # Compressibility effect
    if mach_number < 0.3:
        compressibility_effect = 'negligible'
    elif mach_number < 0.7:
        compressibility_effect = 'moderate'
    else:
        compressibility_effect = 'significant'
    
    return {
        # Flow Properties
        'reynolds_number': float(reynolds_number),
        'mach_number': float(mach_number),
        'dynamic_pressure': float(dynamic_pressure),
        'air_density': float(atm['density']),
        'air_temperature': float(atm['temperature']),
        'speed_of_sound': float(atm['speed_of_sound']),
        
        # Coefficients
        'drag_coefficient': float(drag_coefficient),
        'lift_coefficient': float(lift_coefficient),
        'moment_coefficient': float(moment_coefficient),
        'skin_friction_coefficient': float(skin_friction_coefficient),
        'pressure_coefficient': 1.0,
        
        # Forces & Moments
        'drag_force': float(drag_force),
        'lift_force': float(lift_force),
        'pitching_moment': float(pitching_moment),
        'resultant_force': float(resultant_force),
        'resultant_angle': float(resultant_angle),
        
        # Performance Metrics
        'lift_to_drag_ratio': float(lift_to_drag_ratio),
        'efficiency': float(efficiency),
        'power_required': float(power_required),
        
        # Reference Values
        'reference_area': float(ref_area),
        'reference_length': float(ref_length),
        
        # Flow Regime
        'flow_regime': flow_regime,
        'compressibility_effect': compressibility_effect,
    }


def calculate_performance_curve(
    velocities: List[float],
    angle_of_attack: float = 0.0,
    altitude: float = 0.0
) -> List[Dict[str, float]]:
    """Calculate aerodynamic performance at multiple velocities"""
    return [
        calculate_aerodynamics(v, angle_of_attack, altitude)
        for v in velocities
    ]


def calculate_aoa_curve(
    velocity: float,
    angles_of_attack: List[float],
    altitude: float = 0.0
) -> List[Dict[str, float]]:
    """Calculate aerodynamic performance at multiple angles of attack"""
    return [
        calculate_aerodynamics(velocity, aoa, altitude)
        for aoa in angles_of_attack
    ]
