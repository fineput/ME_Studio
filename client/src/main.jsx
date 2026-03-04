import { createRoot } from 'react-dom/client'
import './styles/global.scss'
import {BrowserRouter} from 'react-router-dom';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <App />
    </BrowserRouter>

)
