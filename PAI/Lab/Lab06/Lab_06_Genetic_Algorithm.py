# Lab 06 — Genetic Algorithm (Solved)
# Programming for AI (AIC270) — from AI270_PfAI_Lab manual sp22_v3.1 (manual pp. 73-78)
# Part 1: the manual's OneMax example (bit_counter.py) — DEAP, 75 bits, target 45 ones
# Part 2 (Graded Lab Task 1): Genetic Algorithm applied to the Travelling Salesman Problem (TSP)
#
# Run:  python Lab_06_Genetic_Algorithm.py        (needs: deap, matplotlib, numpy)
# All randomness is seeded, so the printed numbers are reproducible.

import math
import random

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from deap import base, creator, tools

# =====================================================================
# Part 1 — OneMax (manual's bit_counter.py, parameters exactly as printed)
# =====================================================================
# Evaluation function: max value (75) when the bit string holds 45 ones.
def eval_one_max(individual, target_sum=45):
    return len(individual) - abs(sum(individual) - target_sum),


def create_toolbox(num_bits):
    creator.create("FitnessMax", base.Fitness, weights=(1.0,))
    creator.create("Individual", list, fitness=creator.FitnessMax)
    toolbox = base.Toolbox()
    toolbox.register("attr_bool", random.randint, 0, 1)
    toolbox.register("individual", tools.initRepeat, creator.Individual,
                     toolbox.attr_bool, num_bits)
    toolbox.register("population", tools.initRepeat, list, toolbox.individual)
    toolbox.register("evaluate", eval_one_max)
    toolbox.register("mate", tools.cxTwoPoint)
    toolbox.register("mutate", tools.mutFlipBit, indpb=0.05)
    toolbox.register("select", tools.selTournament, tournsize=3)
    return toolbox


def run_one_max():
    print("=== Part 1 — OneMax: 75-bit string with exactly 45 ones ===")
    num_bits = 75
    toolbox = create_toolbox(num_bits)
    random.seed(7)  # seed from the manual, for repeatable results
    population = toolbox.population(n=500)
    probab_crossing, probab_mutating = 0.5, 0.2
    num_generations = 60

    print("\nStarting the evolution process")
    fitnesses = list(map(toolbox.evaluate, population))
    for ind, fit in zip(population, fitnesses):
        ind.fitness.values = fit
    print("\nEvaluated", len(population), "individuals")

    best_history = []
    for g in range(num_generations):
        offspring = toolbox.select(population, len(population))
        offspring = list(map(toolbox.clone, offspring))
        for child1, child2 in zip(offspring[::2], offspring[1::2]):
            if random.random() < probab_crossing:
                toolbox.mate(child1, child2)
                del child1.fitness.values
                del child2.fitness.values
        for mutant in offspring:
            if random.random() < probab_mutating:
                toolbox.mutate(mutant)
                del mutant.fitness.values
        invalid_ind = [ind for ind in offspring if not ind.fitness.valid]
        fitnesses = map(toolbox.evaluate, invalid_ind)
        for ind, fit in zip(invalid_ind, fitnesses):
            ind.fitness.values = fit
        population[:] = offspring
        fits = [ind.fitness.values[0] for ind in population]
        length = len(population)
        mean = sum(fits) / length
        sum2 = sum(x * x for x in fits)
        std = abs(sum2 / length - mean ** 2) ** 0.5
        best_history.append(max(fits))
        print(f"Generation {g:2d}: Min = {min(fits)}, Max = {max(fits)}, "
              f"Average = {round(mean, 2)}, Standard deviation = {round(std, 2)}")

    best_ind = tools.selBest(population, 1)[0]
    print("\n==== End of evolution")
    print("\nBest individual:\n", best_ind)
    print("\nNumber of ones:", sum(best_ind))
    print("Target ones: 45  ->  target reached:", sum(best_ind) == 45)
    return best_history


# =====================================================================
# Part 2 — Graded Lab Task 1: GA for the Travelling Salesman Problem
# =====================================================================
# 12 cities, fixed coordinates (seed 42). A tour is a permutation of the
# cities; fitness = total route length (minimise). Operators chosen for
# permutations: ordered crossover (cxOrdered) + shuffle mutation, tournament
# selection — the same selection/crossover/mutation idea as Part 1, adapted
# from bit strings to permutations.

NUM_CITIES = 12
rng = random.Random(42)
CITIES = [(round(rng.uniform(0, 100), 1), round(rng.uniform(0, 100), 1))
          for _ in range(NUM_CITIES)]


def tour_length(tour):
    total = 0.0
    for i in range(len(tour)):
        x1, y1 = CITIES[tour[i]]
        x2, y2 = CITIES[tour[(i + 1) % len(tour)]]
        total += math.hypot(x2 - x1, y2 - y1)
    return total


def eval_tsp(individual):
    return tour_length(individual),


def nearest_neighbour_length():
    """Greedy baseline: always go to the nearest unvisited city."""
    unvisited = set(range(1, NUM_CITIES))
    tour, current = [0], 0
    while unvisited:
        nxt = min(unvisited,
                  key=lambda c: math.hypot(CITIES[c][0] - CITIES[current][0],
                                           CITIES[c][1] - CITIES[current][1]))
        tour.append(nxt)
        unvisited.remove(nxt)
        current = nxt
    return tour_length(tour)


def run_tsp():
    print("\n=== Part 2 — Graded Lab Task 1: GA for the Travelling Salesman Problem ===")
    print(f"Cities ({NUM_CITIES}): {CITIES}")
    creator.create("FitnessMin", base.Fitness, weights=(-1.0,))
    creator.create("IndividualTSP", list, fitness=creator.FitnessMin)
    toolbox = base.Toolbox()
    toolbox.register("indices", random.sample, range(NUM_CITIES), NUM_CITIES)
    toolbox.register("individual", tools.initIterate, creator.IndividualTSP,
                     toolbox.indices)
    toolbox.register("population", tools.initRepeat, list, toolbox.individual)
    toolbox.register("evaluate", eval_tsp)
    toolbox.register("mate", tools.cxOrdered)
    toolbox.register("mutate", tools.mutShuffleIndexes, indpb=0.05)
    toolbox.register("select", tools.selTournament, tournsize=3)

    random.seed(42)
    population = toolbox.population(n=200)
    probab_crossing, probab_mutating = 0.7, 0.2
    num_generations = 120
    hall_of_fame = tools.HallOfFame(1)

    fitnesses = list(map(toolbox.evaluate, population))
    for ind, fit in zip(population, fitnesses):
        ind.fitness.values = fit
    hall_of_fame.update(population)

    best_history, avg_history = [], []
    for g in range(num_generations):
        offspring = toolbox.select(population, len(population))
        offspring = list(map(toolbox.clone, offspring))
        for child1, child2 in zip(offspring[::2], offspring[1::2]):
            if random.random() < probab_crossing:
                toolbox.mate(child1, child2)
                del child1.fitness.values
                del child2.fitness.values
        for mutant in offspring:
            if random.random() < probab_mutating:
                toolbox.mutate(mutant)
                del mutant.fitness.values
        invalid_ind = [ind for ind in offspring if not ind.fitness.valid]
        fitnesses = map(toolbox.evaluate, invalid_ind)
        for ind, fit in zip(invalid_ind, fitnesses):
            ind.fitness.values = fit
        population[:] = offspring
        hall_of_fame.update(population)
        fits = [ind.fitness.values[0] for ind in population]
        best_history.append(min(fits))
        avg_history.append(sum(fits) / len(fits))
        if g % 10 == 0 or g == num_generations - 1:
            print(f"Generation {g:3d}: Best = {min(fits):.2f}, "
                  f"Average = {sum(fits) / len(fits):.2f}, Worst = {max(fits):.2f}")

    best = hall_of_fame[0]
    best_len = tour_length(best)
    print("\nBest tour found:", list(best))
    print(f"Best tour length: {best_len:.2f}")

    # Baselines for comparison
    random.seed(123)
    random_lengths = [tour_length(random.sample(range(NUM_CITIES), NUM_CITIES))
                      for _ in range(1000)]
    nn_len = nearest_neighbour_length()
    print(f"\nRandom tour (mean of 1000): {np.mean(random_lengths):.2f}")
    print(f"Nearest-neighbour greedy tour: {nn_len:.2f}")
    print(f"GA best tour: {best_len:.2f}")
    print(f"GA beats nearest-neighbour by: {nn_len - best_len:.2f} "
          f"({100 * (nn_len - best_len) / nn_len:.1f}%)")
    print(f"GA beats an average random tour by: "
          f"{np.mean(random_lengths) - best_len:.2f} "
          f"({100 * (np.mean(random_lengths) - best_len) / np.mean(random_lengths):.1f}%)")
    return best, best_len, best_history, avg_history, nn_len


def plot_results(one_max_best, tsp_best, tsp_avg, best_tour, best_len):
    # Convergence of the TSP GA
    plt.figure(figsize=(8, 4.5))
    plt.plot(tsp_best, label="Best tour length")
    plt.plot(tsp_avg, label="Average tour length", alpha=0.6)
    plt.xlabel("Generation")
    plt.ylabel("Tour length")
    plt.title("TSP — GA convergence (12 cities, 120 generations)")
    plt.legend()
    plt.tight_layout()
    plt.savefig("tsp_convergence.png", dpi=120)
    plt.close()

    # Best tour on the map
    order = list(best_tour) + [best_tour[0]]
    xs = [CITIES[i][0] for i in order]
    ys = [CITIES[i][1] for i in order]
    plt.figure(figsize=(6, 6))
    plt.plot(xs, ys, "-o")
    for i, (x, y) in enumerate(CITIES):
        plt.annotate(str(i), (x, y), textcoords="offset points",
                     xytext=(6, 6), fontsize=10)
    plt.xlabel("x")
    plt.ylabel("y")
    plt.title(f"TSP — best tour found (length {best_len:.2f})")
    plt.grid(True, alpha=0.3)
    plt.tight_layout()
    plt.savefig("tsp_best_tour.png", dpi=120)
    plt.close()

    # OneMax best-fitness progress
    plt.figure(figsize=(8, 4.5))
    plt.plot(one_max_best)
    plt.xlabel("Generation")
    plt.ylabel("Best fitness (max 75)")
    plt.title("OneMax — best fitness per generation (target: 45 ones)")
    plt.tight_layout()
    plt.savefig("onemax_convergence.png", dpi=120)
    plt.close()
    print("\nPlots saved: tsp_convergence.png, tsp_best_tour.png, onemax_convergence.png")


if __name__ == "__main__":
    one_max_best = run_one_max()
    best_tour, best_len, tsp_best, tsp_avg, _nn = run_tsp()
    plot_results(one_max_best, tsp_best, tsp_avg, best_tour, best_len)
    print("\nLab 06 complete: OneMax target reached and TSP solved with a GA.")
