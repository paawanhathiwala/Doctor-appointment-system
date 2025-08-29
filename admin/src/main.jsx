import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import AppContextProvider from '../../front_end/src/context/AppContext.jsx'
import DoctorcontextProvider from './context/Doctorcontext.jsx'
import AdmincontextProvider from './context/Admincontext.jsx'


createRoot(document.getElementById('root')).render(


    <BrowserRouter>
    <AppContextProvider>
       <DoctorcontextProvider>
         <AdmincontextProvider>
        <App />
         </AdmincontextProvider>
       </DoctorcontextProvider>
    </AppContextProvider>
        
      </BrowserRouter>
  


)
