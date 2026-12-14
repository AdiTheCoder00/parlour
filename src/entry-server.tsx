import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

/** Used at build time to write the page as plain HTML into dist/index.html. */
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
