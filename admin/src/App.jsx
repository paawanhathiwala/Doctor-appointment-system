import React, { useContext } from 'react'
import Login_admin from './pages/Login_admin'
import { ToastContainer, toast } from 'react-toastify';
import { Admincontext } from './context/Admincontext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { Route, Routes } from 'react-router-dom';
import DashBoard from './pages/admin/DashBoard';
import AllApointments from './pages/admin/AllApointments';
import AddDoctor from './pages/admin/AddDoctor';
import DoctorsList from './pages/admin/DoctorsList';
import { Doctorcontext } from './context/Doctorcontext';
import DoctorDashboard from './pages/Doctor/DoctorDashboard';
import DoctorProfile from './pages/Doctor/DoctorProfile';
import DoctorAppointment from './pages/Doctor/DoctorAppointment';

const App = () => {
  const {atoken}=useContext(Admincontext)
  const {dtoken}=useContext(Doctorcontext)
  return atoken || dtoken ? (
    <div  className='h-screen overflow-y-hidden bg-slate-200'>
       <Navbar/>
       <div className='flex '>
       <Sidebar/>
       <Routes>
        <Route path='/' element={<></>}/>
                <Route path='/admin-dashboard' element={<DashBoard/>}/>
                        <Route path='/all-appointments' element={<AllApointments/>}/>
                <Route path='/add-doctor' element={<AddDoctor/>}/>

                        <Route path='/doctors-list' element={<DoctorsList/>}/>
      <Route path='/doctor-dashboard' element={<DoctorDashboard/>}/>
      <Route path='/doctor-appointments' element={<DoctorAppointment/>}/>
      <Route path='/doctor-profile' element={<DoctorProfile/>}/>

       </Routes>
       </div>
       

       <ToastContainer />
    </div>
  )  :(
    <div className='bg-slate-200 h-screen'>
      <Login_admin/>
       <ToastContainer />
    </div>
  )
}

export default App