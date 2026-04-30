import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { RemotePad } from './RemotePad'

describe('RemotePad', () => {
  it('sends Samsung color key constants for A/B/C/D buttons', async () => {
    const user = userEvent.setup()
    const onSendKey = vi.fn().mockResolvedValue(undefined)

    render(
      <RemotePad
        disabled={false}
        onSendKey={onSendKey}
        onWake={vi.fn().mockResolvedValue(undefined)}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Red A' }))
    await user.click(screen.getByRole('button', { name: 'Green B' }))
    await user.click(screen.getByRole('button', { name: 'Yellow C' }))
    await user.click(screen.getByRole('button', { name: 'Blue D' }))

    expect(onSendKey).toHaveBeenNthCalledWith(1, 'KEY_RED')
    expect(onSendKey).toHaveBeenNthCalledWith(2, 'KEY_GREEN')
    expect(onSendKey).toHaveBeenNthCalledWith(3, 'KEY_YELLOW')
    expect(onSendKey).toHaveBeenNthCalledWith(4, 'KEY_CYAN')
  })
})
