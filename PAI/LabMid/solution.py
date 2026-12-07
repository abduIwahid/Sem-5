import random
import copy

# ─────────────────────────────────────────────
#  MAZE  (0 = free, 1 = wall)
# ─────────────────────────────────────────────
MAZE = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
    [1, 0, 1, 0, 1, 0, 1, 1, 0, 1],
    [1, 0, 1, 0, 0, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 0, 1, 0, 0, 0, 1],
    [1, 1, 1, 0, 1, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 1, 1, 1, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
]

START  = (1, 1)
GOAL   = (8, 8)
ROWS   = len(MAZE)
COLS   = len(MAZE[0])

CHROM_LEN     = 192
POP_SIZE      = 100
GENERATIONS   = 200
MUTATION_RATE = 0.01
MAX_STEPS     = 200

# Directions: 0=N, 1=E, 2=S, 3=W
DR = [-1, 0, 1,  0]
DC = [ 0, 1, 0, -1]

ACTION_MAP = {
    '000': 'nothing',
    '001': 'forward',
    '010': 'back',
    '011': 'left',
    '100': 'right',
}


def get_sensors(row, col, direction):
    def blocked(r, c):
        if r < 0 or r >= ROWS or c < 0 or c >= COLS:
            return 1
        return 1 if MAZE[r][c] == 1 else 0

    d  = direction
    dl = (d - 1) % 4
    dr = (d + 1) % 4
    db = (d + 2) % 4

    fl   = (row + DR[dl] + DR[d], col + DC[dl] + DC[d])
    fc   = (row + DR[d],          col + DC[d])
    fr_p = (row + DR[dr] + DR[d], col + DC[dr] + DC[d])
    lft  = (row + DR[dl],         col + DC[dl])
    rgt  = (row + DR[dr],         col + DC[dr])
    bk   = (row + DR[db],         col + DC[db])

    return tuple(blocked(*p) for p in [fl, fc, fr_p, lft, rgt, bk])


def decode_action(chromosome, sensors):
    idx   = int(''.join(str(s) for s in sensors), 2)
    bits  = ''.join(str(b) for b in chromosome[idx*3: idx*3+3])
    return ACTION_MAP.get(bits, 'nothing')


def simulate(chromosome):
    row, col  = START
    direction = 1
    min_dist  = abs(row - GOAL[0]) + abs(col - GOAL[1])

    for step in range(MAX_STEPS):
        if (row, col) == GOAL:
            return step, 0, True

        action = decode_action(chromosome, get_sensors(row, col, direction))

        if action == 'forward':
            nr, nc = row + DR[direction], col + DC[direction]
            if MAZE[nr][nc] == 0: row, col = nr, nc
        elif action == 'back':
            bd = (direction + 2) % 4
            nr, nc = row + DR[bd], col + DC[bd]
            if MAZE[nr][nc] == 0: row, col = nr, nc
        elif action == 'left':
            direction = (direction - 1) % 4
        elif action == 'right':
            direction = (direction + 1) % 4

        d = abs(row - GOAL[0]) + abs(col - GOAL[1])
        if d < min_dist:
            min_dist = d

    return MAX_STEPS, min_dist, False


def fitness(chromosome):
    steps, min_dist, reached = simulate(chromosome)
    if reached:
        return 1000 + (MAX_STEPS - steps)
    return max(0, 100 - min_dist * 5)


def random_chromosome():
    chrom = []
    for _ in range(64):
        bits = format(random.randint(0, 4), '03b')
        chrom.extend(int(b) for b in bits)
    return chrom


def selection(population, fitnesses):
    candidates = random.sample(list(zip(population, fitnesses)), 3)
    return max(candidates, key=lambda x: x[1])[0]


def crossover(p1, p2):
    pt = random.randint(1, CHROM_LEN - 1)
    return p1[:pt] + p2[pt:], p2[:pt] + p1[pt:]


def mutate(chromosome):
    chrom = chromosome[:]
    for i in range(CHROM_LEN):
        if random.random() < MUTATION_RATE:
            chrom[i] = 1 - chrom[i]
    for i in range(0, CHROM_LEN, 3):
        if int(''.join(str(b) for b in chrom[i:i+3]), 2) > 4:
            for j, b in enumerate(format(random.randint(0, 4), '03b')):
                chrom[i+j] = int(b)
    return chrom


def run_ga():
    population = [random_chromosome() for _ in range(POP_SIZE)]
    best_chrom, best_fit = None, -1

    for gen in range(GENERATIONS):
        fitnesses = [fitness(c) for c in population]
        idx = max(range(POP_SIZE), key=lambda i: fitnesses[i])

        if fitnesses[idx] > best_fit:
            best_fit  = fitnesses[idx]
            best_chrom = population[idx][:]

        print(f"Gen {gen+1:3d} | Best: {fitnesses[idx]:6.1f} | Avg: {sum(fitnesses)/len(fitnesses):6.1f} | All-time: {best_fit:6.1f}")

        if best_fit >= 1000:
            print("Optimal solution found — early stopping.")
            break

        sorted_pop = sorted(zip(fitnesses, population), reverse=True)
        new_pop    = [copy.deepcopy(ind) for _, ind in sorted_pop[:2]]

        while len(new_pop) < POP_SIZE:
            c1, c2 = crossover(selection(population, fitnesses), selection(population, fitnesses))
            new_pop.append(mutate(c1))
            if len(new_pop) < POP_SIZE:
                new_pop.append(mutate(c2))

        population = new_pop

    return best_chrom, best_fit


def display_path(chromosome):
    row, col  = START
    direction = 1
    path      = [(row, col)]

    for _ in range(MAX_STEPS):
        if (row, col) == GOAL: break
        action = decode_action(chromosome, get_sensors(row, col, direction))

        if action == 'forward':
            nr, nc = row + DR[direction], col + DC[direction]
            if MAZE[nr][nc] == 0: row, col = nr, nc
        elif action == 'back':
            bd = (direction + 2) % 4
            nr, nc = row + DR[bd], col + DC[bd]
            if MAZE[nr][nc] == 0: row, col = nr, nc
        elif action == 'left':
            direction = (direction - 1) % 4
        elif action == 'right':
            direction = (direction + 1) % 4

        path.append((row, col))

    grid = [['#' if c == 1 else ' ' for c in r] for r in MAZE]
    for r, c in path: grid[r][c] = '.'
    grid[START[0]][START[1]] = 'S'
    grid[GOAL[0]][GOAL[1]]   = 'E'

    print("\n=== MAZE PATH ===")
    for r in grid: print(' '.join(r))
    print(f"\nReached goal: {(row, col) == GOAL}  |  Steps: {len(path)-1}")


if __name__ == '__main__':
    print("=" * 55)
    print("  GA-Based Robotic Maze Controller | AIC270")
    print("=" * 55)
    best_chrom, best_fit = run_ga()
    print(f"\nBest fitness: {best_fit}")
    display_path(best_chrom)
