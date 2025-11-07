import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import ReduxDemo from './ReduxDemo'
import MaterialUIDemo from './MaterialUIDemo'
import App from './App'
//import App from './App.jsx'
//import App2 from './App2'
// import App3 from './App3'
// import PropsDemo from './PropsDemo'
// import NonStateDemo from './NonStateDemo'
//import StateObjectDemo from './StateObjectDemo'
// import ListRender from './ListRender'
// import TimerDemo from './TimerDemo'o

// import Form from './Form'
//import ReactRouterDemo from './ReactRouterDemo'
//import ChildToParent from './ChildToParent'
//import ReusableComponents from './ReusableComponents'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    < App/>
  </StrictMode>,
)
