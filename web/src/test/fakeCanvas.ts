import { vi } from 'vitest'

/** A small fake 2D canvas context: the calls the snowfall layer makes, as spies. */
export function fakeContext2D() {
  return {
    clearRect: vi.fn(),
    beginPath: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    setTransform: vi.fn(),
    fillStyle: '',
    globalAlpha: 1,
  }
}

export type FakeContext2D = ReturnType<typeof fakeContext2D>
