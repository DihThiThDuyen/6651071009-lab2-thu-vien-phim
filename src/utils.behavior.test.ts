import { describe, expect, it, vi } from 'vitest'
import { debounce } from './utils'

describe('debounce arguments', () => {
  it('chỉ gọi một lần với đối số cuối cùng', () => {
    vi.useFakeTimers()
    const fn = vi.fn<(value: string) => void>()
    const debounced = debounce(fn, 300)

    debounced('first')
    debounced('last')
    vi.advanceTimersByTime(300)

    expect(fn).toHaveBeenCalledTimes(1)
    expect(fn).toHaveBeenCalledWith('last')
    vi.useRealTimers()
  })
})
