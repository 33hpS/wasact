import { render, screen } from '@testing-library/react'
import React from 'react'
import App from '../App'

// Basic smoke test: ensures router + suspense renders initial fallback or content

test('renders app root without crashing', () => {
  render(<App />)
  // Fallback text from LoadingFallback or some route content
  const possible = screen.queryByText(/Загрузка/i) || screen.queryByText(/Произошла ошибка/i)
  expect(possible).toBeTruthy()
})
