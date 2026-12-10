import { describe, expect, it } from 'vitest'
import {
  canMoveGame2048,
  createGame2048,
  moveGame2048,
  type Game2048State,
} from '../../src/features/builder/preview/game-2048-model'

function stateWithBoard(board: number[]): Game2048State {
  return {
    ...createGame2048('unit-test'),
    board,
    score: 0,
    status: 'playing',
    moveCount: 0,
    reached2048: false,
  }
}

describe('2048 model', () => {
  it('creates deterministic starting boards', () => {
    expect(createGame2048('same-seed')).toEqual(createGame2048('same-seed'))
    expect(createGame2048('same-seed').board.filter(Boolean)).toHaveLength(2)
  })

  it('moves, merges equal tiles once and adds their values to the score', () => {
    const state = stateWithBoard([2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
    const moved = moveGame2048(state, 'left')

    expect(moved.score).toBe(8)
    expect(moved.board[0]).toBe(4)
    expect(moved.board[1]).toBe(4)
    expect(moved.board.filter(Boolean)).toHaveLength(3)
    expect(moved.moveCount).toBe(1)
  })

  it('does not spawn a tile when a move changes nothing', () => {
    const state = stateWithBoard([2, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])

    expect(moveGame2048(state, 'left')).toBe(state)
  })

  it('detects when no move remains', () => {
    const board = [2, 4, 2, 4, 4, 2, 4, 2, 2, 4, 2, 4, 4, 2, 4, 2]

    expect(canMoveGame2048(board)).toBe(false)
    expect(canMoveGame2048([...board.slice(1), 0])).toBe(true)
  })
})
