import { hydrateRoot } from 'react-dom/client'
import App from './main'
import './base.css'
import './story.css'
import './mobile.css'

hydrateRoot(document.getElementById('root'), <App />)
