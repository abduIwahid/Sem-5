# Lab 06 — Genetic Algorithm (Solved)

Programming for AI (AIC270) — Lab 06 from *AI270_PfAI_Lab manual sp22_v3.1* (manual pp. 73–78),
fully solved and executed end-to-end. All outputs inside the notebook are real results produced by
running it (DEAP 1.4.4). Randomness is seeded, so the numbers are reproducible.

## Contents

| File | What it is |
|---|---|
| `Lab_06_Genetic_Algorithm.ipynb` | The solved lab — Part 1 (OneMax) + Graded Lab Task 1 (TSP), with outputs |
| `Lab_06_Genetic_Algorithm.py` | The same code as a plain Python script |
| `tsp_convergence.png` | GA convergence plot for the TSP (best + average tour length) |
| `tsp_best_tour.png` | Map of the best tour found |
| `onemax_convergence.png` | OneMax best-fitness progress per generation |
| `requirements.txt` | Python packages needed |

## What is solved

- **Part 1 — OneMax (manual's `bit_counter.py`)** — 75-bit string, target exactly 45 ones;
  population 500, 60 generations, crossover 0.5, mutation 0.2, tournament size 3, seed 7.
  Result: best individual holds **45 ones** (fitness **75/75**) — target reached exactly.
- **Graded Lab Task 1 — GA for the Travelling Salesman Problem** — 12 cities, fixed coordinates
  (seed 42); a tour is a permutation, fitness is total route length (minimise). Ordered crossover
  (`cxOrdered`) + shuffle mutation + tournament selection, population 200, 120 generations.
  Result: best tour `[3, 9, 0, 4, 11, 1, 6, 5, 8, 7, 2, 10]`, length **272.20** — beating the
  greedy nearest-neighbour tour (**305.47**) by **10.9%** and an average random tour (**615.61**)
  by **55.8%**. The best tour converges by about generation 20 and then holds.

## Notes

- The same three operators drive both parts — selection (tournament), crossover (two-point on
  bits / ordered on permutations) and mutation (bit-flip / shuffle) — only the encoding changes.
- The manual's Chapter 08 pre-lab reading (Joshi, *Artificial Intelligence with Python*) is
  theory only; no extra code from it is needed for this lab.
