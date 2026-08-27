import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App', () => {
  it('adds a to-do and marks it complete', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('New to-do title'), 'Buy milk')
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(screen.getByText('Buy milk')).toBeInTheDocument()

    await user.click(screen.getByRole('checkbox', { name: /Mark "Buy milk" as complete/ }))

    expect(screen.getByRole('checkbox', { name: /Mark "Buy milk" as incomplete/ })).toBeChecked()
  })

  it('deletes a to-do', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('New to-do title'), 'Walk the dog')
    await user.click(screen.getByRole('button', { name: 'Add' }))

    await user.click(screen.getByRole('button', { name: 'Delete "Walk the dog"' }))

    expect(screen.queryByText('Walk the dog')).not.toBeInTheDocument()
    expect(screen.getByText('No to-dos yet. Add one above.')).toBeInTheDocument()
  })
})
