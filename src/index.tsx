import App from './app/App'
import './style.css'
import ReactDOM from 'react-dom/client'

const rootElement = document.querySelector('#root')

if (!rootElement) {
    throw new Error('Root element not found')
}

const root = ReactDOM.createRoot(rootElement)

root.render(<App />)
