export const GAME_2048_SIZE = 4

export type Game2048Direction = 'up' | 'down' | 'left' | 'right'

export type Game2048State = {
  board: number[]
  score: number
  status: 'playing' | 'over'
  reached2048: boolean
  moveCount: number
  seed: number
}

function hashSeed(value: number | string): number {
  if (typeof value === 'number') return value >>> 0

  let hash = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function deterministicRandom(seed: number, moveCount: number, salt: number): number {
  let value = (seed ^ Math.imul(moveCount + 1, 0x9e3779b1) ^ Math.imul(salt + 1, 0x85ebca6b)) >>> 0
  value ^= value >>> 16
  value = Math.imul(value, 0x7feb352d)
  value ^= value >>> 15
  value = Math.imul(value, 0x846ca68b)
  value ^= value >>> 16
  return (value >>> 0) / 4294967296
}

function spawnDeterministicTile(board: number[], seed: number, moveCount: number, salt: number): number[] {
  const emptyIndexes = board.map((value, index) => (value === 0 ? index : -1)).filter((index) => index >= 0)
  if (emptyIndexes.length === 0) return board

  const next = [...board]
  const positionRoll = deterministicRandom(seed, moveCount, salt * 2)
  const valueRoll = deterministicRandom(seed, moveCount, salt * 2 + 1)
  const targetIndex = emptyIndexes[Math.floor(positionRoll * emptyIndexes.length)] as number
  next[targetIndex] = valueRoll < 0.9 ? 2 : 4
  return next
}

function linePositions(direction: Game2048Direction, line: number): number[] {
  if (direction === 'left') return [0, 1, 2, 3].map((column) => line * GAME_2048_SIZE + column)
  if (direction === 'right') return [3, 2, 1, 0].map((column) => line * GAME_2048_SIZE + column)
  if (direction === 'up') return [0, 1, 2, 3].map((row) => row * GAME_2048_SIZE + line)
  return [3, 2, 1, 0].map((row) => row * GAME_2048_SIZE + line)
}

function collapseLine(values: number[]): { values: number[]; score: number } {
  const compact = values.filter((value) => value !== 0)
  const next: number[] = []
  let score = 0

  for (let index = 0; index < compact.length; index += 1) {
    const current = compact[index] as number
    const following = compact[index + 1]
    if (following === current) {
      const merged = current * 2
      next.push(merged)
      score += merged
      index += 1
    } else {
      next.push(current)
    }
  }

  while (next.length < GAME_2048_SIZE) next.push(0)
  return { values: next, score }
}

export function canMoveGame2048(board: number[]): boolean {
  if (board.some((value) => value === 0)) return true

  for (let row = 0; row < GAME_2048_SIZE; row += 1) {
    for (let column = 0; column < GAME_2048_SIZE; column += 1) {
      const index = row * GAME_2048_SIZE + column
      const value = board[index]
      if (column + 1 < GAME_2048_SIZE && value === board[index + 1]) return true
      if (row + 1 < GAME_2048_SIZE && value === board[index + GAME_2048_SIZE]) return true
    }
  }

  return false
}

export function createGame2048(seedInput: number | string = 2048): Game2048State {
  const seed = hashSeed(seedInput)
  let board = Array<number>(GAME_2048_SIZE * GAME_2048_SIZE).fill(0)
  board = spawnDeterministicTile(board, seed, 0, 0)
  board = spawnDeterministicTile(board, seed, 0, 1)

  return {
    board,
    score: 0,
    status: canMoveGame2048(board) ? 'playing' : 'over',
    reached2048: false,
    moveCount: 0,
    seed,
  }
}

export function moveGame2048(state: Game2048State, direction: Game2048Direction): Game2048State {
  if (state.status === 'over') return state

  const board = [...state.board]
  let scoreDelta = 0
  let changed = false

  for (let line = 0; line < GAME_2048_SIZE; line += 1) {
    const positions = linePositions(direction, line)
    const collapsed = collapseLine(positions.map((position) => board[position] as number))
    scoreDelta += collapsed.score

    positions.forEach((position, index) => {
      const nextValue = collapsed.values[index] as number
      if (board[position] !== nextValue) changed = true
      board[position] = nextValue
    })
  }

  if (!changed) return state

  const moveCount = state.moveCount + 1
  const nextBoard = spawnDeterministicTile(board, state.seed, moveCount, 0)
  const reached2048 = state.reached2048 || nextBoard.some((value) => value >= 2048)

  return {
    ...state,
    board: nextBoard,
    score: state.score + scoreDelta,
    status: canMoveGame2048(nextBoard) ? 'playing' : 'over',
    reached2048,
    moveCount,
  }
}
