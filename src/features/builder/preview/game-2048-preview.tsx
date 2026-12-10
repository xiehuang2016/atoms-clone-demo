import { useEffect, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from 'lucide-react'
import type { GeneratedAppSpec } from '../../../types/builder'
import { createGame2048, moveGame2048, type Game2048Direction } from './game-2048-model'

type Game2048PreviewProps = {
  app: GeneratedAppSpec
  projectId: string
}

const tileColors: Record<number, { background: string; color: string }> = {
  2: { background: '#eee4da', color: '#776e65' },
  4: { background: '#ede0c8', color: '#776e65' },
  8: { background: '#f2b179', color: '#f9f6f2' },
  16: { background: '#f59563', color: '#f9f6f2' },
  32: { background: '#f67c5f', color: '#f9f6f2' },
  64: { background: '#f65e3b', color: '#f9f6f2' },
  128: { background: '#edcf72', color: '#f9f6f2' },
  256: { background: '#edcc61', color: '#f9f6f2' },
  512: { background: '#edc850', color: '#f9f6f2' },
  1024: { background: '#edc53f', color: '#f9f6f2' },
  2048: { background: '#edc22e', color: '#f9f6f2' },
}

function tileStyle(value: number): { background: string; color: string } {
  return tileColors[value] ?? { background: '#3c3a32', color: '#f9f6f2' }
}

// 2048 模板：键盘、触屏方向键和纯模型状态共享同一套移动逻辑。
function Game2048Preview({ app, projectId }: Game2048PreviewProps) {
  const [restartCount, setRestartCount] = useState(0)
  const [game, setGame] = useState(() => createGame2048(projectId))

  const move = (direction: Game2048Direction) => {
    setGame((current) => moveGame2048(current, direction))
  }

  const restart = () => {
    const nextRestartCount = restartCount + 1
    setRestartCount(nextRestartCount)
    setGame(createGame2048(`${projectId}:${nextRestartCount}`))
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const keyDirections: Partial<Record<string, Game2048Direction>> = {
        ArrowUp: 'up',
        ArrowDown: 'down',
        ArrowLeft: 'left',
        ArrowRight: 'right',
      }
      const direction = keyDirections[event.key]
      if (!direction) return
      event.preventDefault()
      move(direction)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_220px]">
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h4 className="text-2xl font-semibold" style={{ color: app.theme.text }}>
              {app.title}
            </h4>
            <p className="mt-2 max-w-xl text-sm leading-6 opacity-70">{app.subtitle}</p>
          </div>
          <div className="flex gap-2">
            <div className="min-w-20 rounded-xl px-3 py-2 text-center" style={{ backgroundColor: '#bbada0' }}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#eee4da]">Score</p>
              <p data-testid="game-2048-score" className="mt-0.5 text-lg font-bold leading-none text-white">
                {game.score}
              </p>
            </div>
            <button
              type="button"
              onClick={restart}
              className="inline-flex h-[52px] items-center gap-2 rounded-xl px-3 text-xs font-bold text-white"
              style={{ backgroundColor: '#8f7a66' }}
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Restart
            </button>
          </div>
        </div>

        <div className="relative mt-5">
          <div
            data-testid="game-2048-board"
            role="grid"
            aria-label="2048 game board"
            className="grid grid-cols-4 gap-2 rounded-2xl p-2 shadow-inner"
            style={{ backgroundColor: '#bbada0' }}
          >
            {game.board.map((value, index) => {
              const colors = tileStyle(value)
              return (
                <div
                  key={index}
                  role="gridcell"
                  data-tile-index={index}
                  data-value={value}
                  aria-label={value ? `${value} tile` : 'Empty tile'}
                  className="flex aspect-square items-center justify-center rounded-xl text-2xl font-bold tabular-nums sm:text-3xl"
                  style={{
                    backgroundColor: value ? colors.background : 'rgba(238, 228, 218, 0.35)',
                    color: colors.color,
                  }}
                >
                  {value || ''}
                </div>
              )
            })}
          </div>

          {game.status === 'over' ? (
            <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-[#faf8ef]/88">
              <div className="text-center">
                <p className="text-3xl font-bold text-[#776e65]">Game over</p>
                <button
                  type="button"
                  onClick={restart}
                  className="mt-4 rounded-xl bg-[#8f7a66] px-5 py-2.5 text-sm font-bold text-white"
                >
                  Try again
                </button>
              </div>
            </div>
          ) : null}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs opacity-60">Use the arrow keys or the control pad. Moves: {game.moveCount}</p>
          {game.reached2048 ? (
            <p role="status" className="text-xs font-bold" style={{ color: app.theme.accent }}>
              2048 reached
            </p>
          ) : null}
        </div>
      </div>

      <aside className="rounded-2xl border border-black/5 bg-white/55 p-4">
        <p className="text-xs font-semibold opacity-55">Movement</p>
        <div className="mx-auto mt-4 grid w-36 grid-cols-3 gap-2">
          <span />
          <button
            type="button"
            aria-label="Move up"
            onClick={() => move('up')}
            className="game-direction-button"
          >
            <ArrowUp className="size-5" aria-hidden="true" />
          </button>
          <span />
          <button
            type="button"
            aria-label="Move left"
            onClick={() => move('left')}
            className="game-direction-button"
          >
            <ArrowLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Move down"
            onClick={() => move('down')}
            className="game-direction-button"
          >
            <ArrowDown className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Move right"
            onClick={() => move('right')}
            className="game-direction-button"
          >
            <ArrowRight className="size-5" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-4 text-xs leading-5 opacity-65">
          Equal tiles merge once per move. A new tile appears after every valid move.
        </p>
      </aside>
    </div>
  )
}

export default Game2048Preview
