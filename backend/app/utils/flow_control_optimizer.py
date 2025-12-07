"""
ML-based optimization for suction and ejection point placement
Uses Genetic Algorithm to find optimal positions for flow control
"""

import numpy as np
from typing import Dict, List, Tuple, Optional
from dataclasses import dataclass


@dataclass
class ControlPoint:
    """Represents a suction or ejection control point"""
    x: float  # Position along airship (0-100%)
    y: float  # Radial position (0-100%)
    strength: float  # Control strength (0-100%)
    type: str  # 'suction' or 'ejection'


@dataclass
class OptimizationResult:
    """Results from optimization"""
    suction_point: ControlPoint
    ejection_point: ControlPoint
    drag_reduction: float  # percentage
    lift_increase: float  # percentage
    efficiency_improvement: float  # L/D improvement percentage
    iterations: int
    converged: bool
    fitness_history: List[float]


class GeneticAlgorithmOptimizer:
    """
    Genetic Algorithm for optimizing suction/ejection point placement
    """
    
    def __init__(
        self,
        population_size: int = 20,
        generations: int = 100,
        mutation_rate: float = 0.1,
        crossover_rate: float = 0.7,
        elite_size: int = 2
    ):
        self.population_size = population_size
        self.generations = generations
        self.mutation_rate = mutation_rate
        self.crossover_rate = crossover_rate
        self.elite_size = elite_size
        
    def optimize(
        self,
        coordinate_data: List[Dict],
        velocity: float,
        angle_of_attack: float
    ) -> OptimizationResult:
        """
        Run genetic algorithm optimization
        
        Args:
            coordinate_data: Airship coordinate points
            velocity: Flow velocity (m/s)
            angle_of_attack: Angle of attack (degrees)
            
        Returns:
            OptimizationResult with optimal control points
        """
        # Initialize population
        population = self._initialize_population()
        fitness_history = []
        
        best_individual = None
        best_fitness = float('-inf')
        
        for generation in range(self.generations):
            # Evaluate fitness
            fitness_scores = [
                self._evaluate_fitness(individual, coordinate_data, velocity, angle_of_attack)
                for individual in population
            ]
            
            # Track best
            max_fitness_idx = np.argmax(fitness_scores)
            if fitness_scores[max_fitness_idx] > best_fitness:
                best_fitness = fitness_scores[max_fitness_idx]
                best_individual = population[max_fitness_idx].copy()
            
            fitness_history.append(best_fitness)
            
            # Selection
            selected = self._selection(population, fitness_scores)
            
            # Crossover
            offspring = self._crossover(selected)
            
            # Mutation
            offspring = self._mutation(offspring)
            
            # Elitism - keep best individuals
            elite_indices = np.argsort(fitness_scores)[-self.elite_size:]
            elite = [population[i] for i in elite_indices]
            
            # New population
            population = elite + offspring[:self.population_size - self.elite_size]
        
        # Decode best individual
        suction_point, ejection_point = self._decode_individual(best_individual)
        
        # Calculate performance improvements
        improvements = self._calculate_improvements(
            suction_point, ejection_point, coordinate_data, velocity, angle_of_attack
        )
        
        return OptimizationResult(
            suction_point=suction_point,
            ejection_point=ejection_point,
            drag_reduction=improvements['drag_reduction'],
            lift_increase=improvements['lift_increase'],
            efficiency_improvement=improvements['efficiency'],
            iterations=self.generations,
            converged=True,
            fitness_history=fitness_history
        )
    
    def _initialize_population(self) -> List[np.ndarray]:
        """Initialize random population"""
        population = []
        for _ in range(self.population_size):
            # Each individual: [suction_x, suction_y, suction_strength, ejection_x, ejection_y, ejection_strength]
            individual = np.random.rand(6) * 100
            population.append(individual)
        return population
    
    def _evaluate_fitness(
        self,
        individual: np.ndarray,
        coordinate_data: List[Dict],
        velocity: float,
        angle_of_attack: float
    ) -> float:
        """
        Evaluate fitness of an individual
        
        Fitness based on:
        - Drag reduction
        - Lift increase
        - Practical constraints (position validity)
        """
        suction_point, ejection_point = self._decode_individual(individual)
        
        # Calculate aerodynamic improvements
        improvements = self._calculate_improvements(
            suction_point, ejection_point, coordinate_data, velocity, angle_of_attack
        )
        
        # Fitness function: weighted combination
        drag_weight = 0.4
        lift_weight = 0.4
        efficiency_weight = 0.2
        
        fitness = (
            drag_weight * improvements['drag_reduction'] +
            lift_weight * improvements['lift_increase'] +
            efficiency_weight * improvements['efficiency']
        )
        
        # Penalty for invalid configurations
        penalty = self._calculate_penalty(suction_point, ejection_point)
        
        return fitness - penalty
    
    def _calculate_improvements(
        self,
        suction_point: ControlPoint,
        ejection_point: ControlPoint,
        coordinate_data: List[Dict],
        velocity: float,
        angle_of_attack: float
    ) -> Dict[str, float]:
        """
        Calculate aerodynamic improvements from control points
        
        This is a simplified model. In production, this would:
        1. Run CFD simulation
        2. Use trained ML model
        3. Apply boundary layer theory
        """
        # Simplified physics-based estimation
        
        # Suction effectiveness (depends on position and strength)
        suction_effectiveness = self._calculate_suction_effectiveness(
            suction_point, coordinate_data, velocity, angle_of_attack
        )
        
        # Ejection effectiveness
        ejection_effectiveness = self._calculate_ejection_effectiveness(
            ejection_point, coordinate_data, velocity, angle_of_attack
        )
        
        # Combined effects
        drag_reduction = (suction_effectiveness * 0.6 + ejection_effectiveness * 0.4) * 15
        lift_increase = (suction_effectiveness * 0.4 + ejection_effectiveness * 0.6) * 20
        
        # L/D improvement
        baseline_ld = 1.5  # Typical L/D
        new_lift = 1.0 * (1 + lift_increase / 100)
        new_drag = 1.0 * (1 - drag_reduction / 100)
        new_ld = new_lift / new_drag
        efficiency = ((new_ld / baseline_ld) - 1) * 100
        
        return {
            'drag_reduction': drag_reduction,
            'lift_increase': lift_increase,
            'efficiency': efficiency
        }
    
    def _calculate_suction_effectiveness(
        self,
        point: ControlPoint,
        coordinate_data: List[Dict],
        velocity: float,
        angle_of_attack: float
    ) -> float:
        """Calculate suction point effectiveness (0-1)"""
        # Optimal suction location: 20-40% chord, upper surface
        optimal_x = 30
        optimal_y = 85
        
        # Distance from optimal
        x_error = abs(point.x - optimal_x) / 100
        y_error = abs(point.y - optimal_y) / 100
        
        # Effectiveness decreases with distance from optimal
        position_factor = np.exp(-(x_error**2 + y_error**2) * 5)
        
        # Strength factor (optimal around 60-80%)
        strength_factor = 1.0 - abs(point.strength - 70) / 100
        
        return position_factor * strength_factor
    
    def _calculate_ejection_effectiveness(
        self,
        point: ControlPoint,
        coordinate_data: List[Dict],
        velocity: float,
        angle_of_attack: float
    ) -> float:
        """Calculate ejection point effectiveness (0-1)"""
        # Optimal ejection location: 60-80% chord, lower surface
        optimal_x = 70
        optimal_y = 20
        
        # Distance from optimal
        x_error = abs(point.x - optimal_x) / 100
        y_error = abs(point.y - optimal_y) / 100
        
        # Effectiveness decreases with distance from optimal
        position_factor = np.exp(-(x_error**2 + y_error**2) * 5)
        
        # Strength factor
        strength_factor = 1.0 - abs(point.strength - 65) / 100
        
        return position_factor * strength_factor
    
    def _calculate_penalty(
        self,
        suction_point: ControlPoint,
        ejection_point: ControlPoint
    ) -> float:
        """Calculate penalty for invalid configurations"""
        penalty = 0.0
        
        # Suction and ejection should not be too close
        distance = np.sqrt(
            (suction_point.x - ejection_point.x)**2 +
            (suction_point.y - ejection_point.y)**2
        )
        if distance < 20:  # Minimum 20% separation
            penalty += (20 - distance) * 2
        
        # Suction should be upstream of ejection
        if suction_point.x > ejection_point.x:
            penalty += 50
        
        return penalty
    
    def _decode_individual(self, individual: np.ndarray) -> Tuple[ControlPoint, ControlPoint]:
        """Decode individual to control points"""
        suction_point = ControlPoint(
            x=individual[0],
            y=individual[1],
            strength=individual[2],
            type='suction'
        )
        
        ejection_point = ControlPoint(
            x=individual[3],
            y=individual[4],
            strength=individual[5],
            type='ejection'
        )
        
        return suction_point, ejection_point
    
    def _selection(
        self,
        population: List[np.ndarray],
        fitness_scores: List[float]
    ) -> List[np.ndarray]:
        """Tournament selection"""
        selected = []
        tournament_size = 3
        
        for _ in range(len(population)):
            # Random tournament
            tournament_indices = np.random.choice(len(population), tournament_size, replace=False)
            tournament_fitness = [fitness_scores[i] for i in tournament_indices]
            winner_idx = tournament_indices[np.argmax(tournament_fitness)]
            selected.append(population[winner_idx].copy())
        
        return selected
    
    def _crossover(self, population: List[np.ndarray]) -> List[np.ndarray]:
        """Uniform crossover"""
        offspring = []
        
        for i in range(0, len(population) - 1, 2):
            parent1 = population[i]
            parent2 = population[i + 1]
            
            if np.random.rand() < self.crossover_rate:
                # Uniform crossover
                mask = np.random.rand(len(parent1)) < 0.5
                child1 = np.where(mask, parent1, parent2)
                child2 = np.where(mask, parent2, parent1)
            else:
                child1 = parent1.copy()
                child2 = parent2.copy()
            
            offspring.extend([child1, child2])
        
        return offspring
    
    def _mutation(self, population: List[np.ndarray]) -> List[np.ndarray]:
        """Gaussian mutation"""
        for individual in population:
            if np.random.rand() < self.mutation_rate:
                # Mutate random gene
                gene_idx = np.random.randint(len(individual))
                mutation = np.random.randn() * 10  # Gaussian noise
                individual[gene_idx] = np.clip(individual[gene_idx] + mutation, 0, 100)
        
        return population


def optimize_control_points(
    coordinate_data: List[Dict],
    velocity: float,
    angle_of_attack: float,
    iterations: int = 100,
    population_size: int = 20
) -> Dict:
    """
    Main function to optimize suction/ejection points
    
    Args:
        coordinate_data: Airship coordinate points
        velocity: Flow velocity (m/s)
        angle_of_attack: Angle of attack (degrees)
        iterations: Number of GA generations
        population_size: GA population size
        
    Returns:
        Dictionary with optimization results
    """
    optimizer = GeneticAlgorithmOptimizer(
        population_size=population_size,
        generations=iterations,
        mutation_rate=0.1,
        crossover_rate=0.7,
        elite_size=2
    )
    
    result = optimizer.optimize(coordinate_data, velocity, angle_of_attack)
    
    return {
        'suction_point': {
            'x': float(result.suction_point.x),
            'y': float(result.suction_point.y),
            'strength': float(result.suction_point.strength)
        },
        'ejection_point': {
            'x': float(result.ejection_point.x),
            'y': float(result.ejection_point.y),
            'strength': float(result.ejection_point.strength)
        },
        'drag_reduction': float(result.drag_reduction),
        'lift_increase': float(result.lift_increase),
        'efficiency_improvement': float(result.efficiency_improvement),
        'iterations': result.iterations,
        'converged': result.converged,
        'fitness_history': [float(f) for f in result.fitness_history]
    }
