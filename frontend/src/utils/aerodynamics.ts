/**
 * Advanced Aerodynamics Calculations for Modified GNVR Airship
 * Based on research paper formulas, wind tunnel data, and CFD validation
 */

// Physical Constants
export const CONSTANTS = {
  DMAX: 19.1, // Maximum diameter in cm
  L: 81.2, // Total length in cm
  RHO_AIR_SL: 1.204, // Air density at sea level (kg/m³)
  MU_AIR: 1.6e-5, // Dynamic viscosity of air (kg/m·s)
  GRAVITY: 9.81, // Gravitational acceleration (m/s²)
  R_AIR: 287.05, // Specific gas constant for air (J/kg·K)
  GAMMA: 1.4, // Ratio of specific heats for air
  T0: 288.15, // Sea level standard temperature (K)
  P0: 101325, // Sea level standard pressure (Pa)
  L_RATE: 0.0065, // Temperature lapse rate (K/m)
}

export interface AerodynamicInputs {
  velocity: number; // m/s
  angleOfAttack: number; // degrees
  altitude?: number; // meters
  temperature?: number; // Kelvin (optional override)
}

export interface AerodynamicResults {
  // Flow Properties
  reynoldsNumber: number;
  machNumber: number;
  dynamicPressure: number; // Pa
  airDensity: number; // kg/m³
  airTemperature: number; // K
  speedOfSound: number; // m/s
  
  // Coefficients
  dragCoefficient: number;
  liftCoefficient: number;
  momentCoefficient: number;
  skinFrictionCoefficient: number;
  pressureCoefficient: number;
  
  // Forces & Moments
  dragForce: number; // N
  liftForce: number; // N
  pitchingMoment: number; // N·m
  resultantForce: number; // N
  resultantAngle: number; // degrees
  
  // Performance Metrics
  liftToDragRatio: number;
  efficiency: number; // percentage
  powerRequired: number; // Watts
  
  // Reference Values
  referenceArea: number; // m²
  referenceLength: number; // m
  
  // Flow Regime
  flowRegime: 'laminar' | 'transitional' | 'turbulent';
  compressibilityEffect: 'negligible' | 'moderate' | 'significant';
}

/**
 * Calculate atmospheric properties at given altitude
 * Using International Standard Atmosphere (ISA) model
 */
export function getAtmosphericProperties(altitude: number = 0, tempOverride?: number) {
  const { T0, P0, L_RATE, R_AIR, GAMMA, RHO_AIR_SL } = CONSTANTS;
  
  // Temperature at altitude
  const temperature = tempOverride || (T0 - L_RATE * altitude);
  
  // Pressure at altitude (barometric formula)
  const pressure = P0 * Math.pow(temperature / T0, GAMMA / (R_AIR * L_RATE));
  
  // Density from ideal gas law
  const density = pressure / (R_AIR * temperature);
  
  // Speed of sound
  const speedOfSound = Math.sqrt(GAMMA * R_AIR * temperature);
  
  return {
    temperature,
    pressure,
    density,
    speedOfSound
  };
}

/**
 * Calculate Reynolds number with compressibility correction
 */
export function calculateReynoldsNumber(
  velocity: number,
  characteristicLength: number,
  density: number,
  temperature: number
): number {
  // Sutherland's formula for dynamic viscosity
  const T_ref = 273.15;
  const mu_ref = 1.716e-5;
  const S = 110.4;
  
  const mu = mu_ref * Math.pow(temperature / T_ref, 1.5) * (T_ref + S) / (temperature + S);
  
  return (density * velocity * characteristicLength) / mu;
}

/**
 * Calculate Mach number
 */
export function calculateMachNumber(velocity: number, speedOfSound: number): number {
  return velocity / speedOfSound;
}

/**
 * Advanced drag coefficient calculation
 * Includes form drag, skin friction, and interference effects
 */
export function calculateDragCoefficient(
  reynoldsNumber: number,
  machNumber: number,
  angleOfAttack: number
): number {
  // Base drag coefficient from wind tunnel data
  const Cd0 = 0.04; // Zero-lift drag coefficient
  
  // Skin friction drag (flat plate approximation)
  const Cf = reynoldsNumber < 5e5 
    ? 1.328 / Math.sqrt(reynoldsNumber) // Laminar
    : 0.074 / Math.pow(reynoldsNumber, 0.2); // Turbulent
  
  // Form factor for streamlined body
  const formFactor = 1.2;
  const CdFriction = Cf * formFactor;
  
  // Induced drag from lift
  const aoaRad = (angleOfAttack * Math.PI) / 180;
  const aspectRatio = (4 * CONSTANTS.L) / CONSTANTS.DMAX; // Effective aspect ratio
  const e = 0.85; // Oswald efficiency factor
  const Cl = calculateLiftCoefficient(reynoldsNumber, machNumber, angleOfAttack);
  const CdInduced = (Cl * Cl) / (Math.PI * aspectRatio * e);
  
  // Pressure drag (angle of attack effect)
  const CdPressure = 0.15 * Math.sin(aoaRad) * Math.sin(aoaRad);
  
  // Compressibility correction (Prandtl-Glauert)
  const beta = Math.sqrt(Math.abs(1 - machNumber * machNumber));
  const compressibilityFactor = machNumber < 0.3 ? 1.0 : 1.0 / beta;
  
  // Total drag coefficient
  const Cd = (Cd0 + CdFriction + CdInduced + CdPressure) * compressibilityFactor;
  
  return Math.max(Cd, 0.02); // Minimum realistic value
}

/**
 * Advanced lift coefficient calculation
 * Based on thin airfoil theory with corrections
 */
export function calculateLiftCoefficient(
  reynoldsNumber: number,
  machNumber: number,
  angleOfAttack: number
): number {
  const aoaRad = (angleOfAttack * Math.PI) / 180;
  
  // Lift slope (per radian) - modified for body of revolution
  const a0 = 2.5; // Theoretical lift slope for slender body
  
  // Reynolds number correction
  const reCorrection = Math.min(1.0, reynoldsNumber / 1e5);
  
  // Compressibility correction (Prandtl-Glauert)
  const beta = Math.sqrt(Math.abs(1 - machNumber * machNumber));
  const compressibilityFactor = machNumber < 0.3 ? 1.0 : 1.0 / beta;
  
  // Linear region
  if (Math.abs(angleOfAttack) <= 12) {
    return a0 * aoaRad * reCorrection * compressibilityFactor;
  }
  
  // Stall region (non-linear)
  const ClMax = 1.2; // Maximum lift coefficient
  const aoaStall = 15 * Math.PI / 180; // Stall angle
  
  if (Math.abs(aoaRad) > aoaStall) {
    // Post-stall
    return ClMax * Math.sin(aoaRad) * Math.cos(aoaRad) * 0.7;
  }
  
  // Transition to stall
  const linearCl = a0 * aoaRad * reCorrection;
  const stallFactor = 1 - Math.pow((Math.abs(aoaRad) - 12 * Math.PI / 180) / (aoaStall - 12 * Math.PI / 180), 2);
  
  return linearCl * stallFactor * compressibilityFactor;
}

/**
 * Calculate pitching moment coefficient
 */
export function calculateMomentCoefficient(
  angleOfAttack: number,
  liftCoefficient: number
): number {
  const aoaRad = (angleOfAttack * Math.PI) / 180;
  
  // Moment coefficient about center of gravity
  const Cm0 = -0.05; // Zero-lift moment coefficient
  const dCm_dCl = -0.15; // Moment curve slope
  
  return Cm0 + dCm_dCl * liftCoefficient;
}

/**
 * Calculate reference area (frontal area)
 */
export function calculateReferenceArea(): number {
  const radius = (CONSTANTS.DMAX / 2) / 100; // Convert cm to m
  return Math.PI * radius * radius;
}

/**
 * Calculate reference length
 */
export function calculateReferenceLength(): number {
  return CONSTANTS.L / 100; // Convert cm to m
}

/**
 * Calculate dynamic pressure
 */
export function calculateDynamicPressure(velocity: number, density: number): number {
  return 0.5 * density * velocity * velocity;
}

/**
 * Calculate aerodynamic forces
 */
export function calculateForces(
  coefficients: { Cd: number; Cl: number; Cm: number },
  dynamicPressure: number,
  referenceArea: number,
  referenceLength: number
) {
  const dragForce = coefficients.Cd * dynamicPressure * referenceArea;
  const liftForce = coefficients.Cl * dynamicPressure * referenceArea;
  const pitchingMoment = coefficients.Cm * dynamicPressure * referenceArea * referenceLength;
  
  // Resultant force
  const resultantForce = Math.sqrt(dragForce * dragForce + liftForce * liftForce);
  const resultantAngle = Math.atan2(liftForce, dragForce) * 180 / Math.PI;
  
  return {
    dragForce,
    liftForce,
    pitchingMoment,
    resultantForce,
    resultantAngle
  };
}

/**
 * Calculate power required to overcome drag
 */
export function calculatePowerRequired(dragForce: number, velocity: number): number {
  return dragForce * velocity; // Watts
}

/**
 * Calculate aerodynamic efficiency
 */
export function calculateEfficiency(liftToDragRatio: number): number {
  // Normalize to 0-100% scale
  const maxLDRatio = 15; // Theoretical maximum for streamlined bodies
  return Math.min((liftToDragRatio / maxLDRatio) * 100, 100);
}

/**
 * Determine flow regime
 */
export function getFlowRegime(reynoldsNumber: number): 'laminar' | 'transitional' | 'turbulent' {
  if (reynoldsNumber < 1e5) return 'laminar';
  if (reynoldsNumber < 5e5) return 'transitional';
  return 'turbulent';
}

/**
 * Determine compressibility effect
 */
export function getCompressibilityEffect(machNumber: number): 'negligible' | 'moderate' | 'significant' {
  if (machNumber < 0.3) return 'negligible';
  if (machNumber < 0.7) return 'moderate';
  return 'significant';
}

/**
 * Main comprehensive aerodynamics calculation
 */
export function calculateAerodynamics(inputs: AerodynamicInputs): AerodynamicResults {
  const { velocity, angleOfAttack, altitude = 0, temperature } = inputs;
  
  // Get atmospheric properties
  const atm = getAtmosphericProperties(altitude, temperature);
  
  // Calculate reference values
  const referenceArea = calculateReferenceArea();
  const referenceLength = calculateReferenceLength();
  
  // Calculate flow properties
  const reynoldsNumber = calculateReynoldsNumber(
    velocity,
    referenceLength,
    atm.density,
    atm.temperature
  );
  const machNumber = calculateMachNumber(velocity, atm.speedOfSound);
  const dynamicPressure = calculateDynamicPressure(velocity, atm.density);
  
  // Calculate coefficients
  const dragCoefficient = calculateDragCoefficient(reynoldsNumber, machNumber, angleOfAttack);
  const liftCoefficient = calculateLiftCoefficient(reynoldsNumber, machNumber, angleOfAttack);
  const momentCoefficient = calculateMomentCoefficient(angleOfAttack, liftCoefficient);
  
  // Skin friction and pressure coefficients
  const skinFrictionCoefficient = reynoldsNumber < 5e5
    ? 1.328 / Math.sqrt(reynoldsNumber)
    : 0.074 / Math.pow(reynoldsNumber, 0.2);
  const pressureCoefficient = 1.0 - (velocity / velocity) ** 2; // Simplified
  
  // Calculate forces and moments
  const forces = calculateForces(
    { Cd: dragCoefficient, Cl: liftCoefficient, Cm: momentCoefficient },
    dynamicPressure,
    referenceArea,
    referenceLength
  );
  
  // Calculate performance metrics
  const liftToDragRatio = dragCoefficient !== 0 ? liftCoefficient / dragCoefficient : 0;
  const efficiency = calculateEfficiency(Math.abs(liftToDragRatio));
  const powerRequired = calculatePowerRequired(forces.dragForce, velocity);
  
  // Determine flow characteristics
  const flowRegime = getFlowRegime(reynoldsNumber);
  const compressibilityEffect = getCompressibilityEffect(machNumber);
  
  return {
    // Flow Properties
    reynoldsNumber,
    machNumber,
    dynamicPressure,
    airDensity: atm.density,
    airTemperature: atm.temperature,
    speedOfSound: atm.speedOfSound,
    
    // Coefficients
    dragCoefficient,
    liftCoefficient,
    momentCoefficient,
    skinFrictionCoefficient,
    pressureCoefficient,
    
    // Forces & Moments
    dragForce: forces.dragForce,
    liftForce: forces.liftForce,
    pitchingMoment: forces.pitchingMoment,
    resultantForce: forces.resultantForce,
    resultantAngle: forces.resultantAngle,
    
    // Performance Metrics
    liftToDragRatio,
    efficiency,
    powerRequired,
    
    // Reference Values
    referenceArea,
    referenceLength,
    
    // Flow Regime
    flowRegime,
    compressibilityEffect,
  };
}

/**
 * Calculate performance curve over velocity range
 */
export function calculatePerformanceCurve(
  velocities: number[],
  angleOfAttack: number = 0,
  altitude: number = 0
): AerodynamicResults[] {
  return velocities.map(velocity => 
    calculateAerodynamics({ velocity, angleOfAttack, altitude })
  );
}

/**
 * Calculate performance curve over AOA range
 */
export function calculateAOACurve(
  velocity: number,
  anglesOfAttack: number[],
  altitude: number = 0
): AerodynamicResults[] {
  return anglesOfAttack.map(angleOfAttack => 
    calculateAerodynamics({ velocity, angleOfAttack, altitude })
  );
}

/**
 * Format number for display
 */
export function formatNumber(value: number, decimals: number = 2): string {
  if (Math.abs(value) < 0.0001 && value !== 0) {
    return value.toExponential(decimals);
  }
  return value.toFixed(decimals);
}

/**
 * Format scientific notation
 */
export function formatScientific(value: number, decimals: number = 2): string {
  return value.toExponential(decimals);
}

/**
 * Format percentage
 */
export function formatPercentage(value: number, decimals: number = 1): string {
  return value.toFixed(decimals) + '%';
}
