import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import NotAuthorised from './components/NotAuthorised'
import NotFound from './components/NotFound'
import { AuthProvider } from './components/context/AuthContext'
import Login from './components/Login'
import PorterDashboard from './components/porter/PorterDashboard'
import ProtectedRoute from './components/context/ProtectedRoute'
import PorterLayout from './components/porter/PorterLayout'
import CollectMilk from './components/porter/CollectMilk'
import MyCollections from './components/porter/MyCollections'
import PorterNotices from './components/porter/PorterNotices'
import PorterProfile from './components/porter/PorterProfile'
import FarmerLayout from './components/farmer/FarmerLayout'
import FarmerDashboard from './components/farmer/FarmerDashboard'
import FarmerProfile from './components/farmer/FarmerProfile'
import FarmerNotices from './components/farmer/FarmerNotices'
import FarmerCollections from './components/farmer/FarmerCollections'
import FarmerFeedback from './components/farmer/FarmerFeedback'
import CattleAi from './components/farmer/CattleAi'
import AdminLayout from './components/admin/AdminLayout'
import AdminDashboard from './components/admin/AdminDashboard'
import AdminProfile from './components/admin/AdminProfile'
import PortersList from './components/admin/PortersList'
import FarmersList from './components/admin/FarmersList'
import { ToastContainer } from 'react-toastify'
import AddPorter from './components/admin/AddPorter'
import AddFarmer from './components/admin/AddFarmer'
import PorterEdit from './components/admin/PorterEdit'
import FarmerEdit from './components/admin/FarmerEdit'


function App() {


  return (
    <Router>
      <AuthProvider>
        <ToastContainer position="top-right"
        autoClose={3000}
        hideProgressBar={false}/>
        <Routes>

        {/* PorterRoutes */}
        <Route path='/porter-dashboard' element ={
        <ProtectedRoute allowedRoles = {["porter"]}>
            <PorterLayout/>
        </ProtectedRoute>
        }>
        <Route path='' element = {<PorterDashboard/>}/>
        <Route path='porter/collect-milk' element = {<CollectMilk/>}/>
        <Route path='porter/collections' element = {<MyCollections/>}/>
        <Route path='porter/notices' element={<PorterNotices/>}/>
        <Route path='porter/profile' element={<PorterProfile/>}/>
        </Route>


        {/* Farmer Routes */}
        <Route path='/farmer-dashboard' element={
          <ProtectedRoute allowedRoles={["farmer"]}>
            <FarmerLayout/>
          </ProtectedRoute>
        }>
          <Route path='' element = {<FarmerDashboard/>}/>
          <Route path='farmer/profile' element = {<FarmerProfile/>}/>
          <Route path='farmer/notices' element = {<FarmerNotices/>}/>
          <Route path='farmer/collections' element = {<FarmerCollections/>}/>
          <Route path='farmer/feedback' element = {<FarmerFeedback/>}/>
          <Route path='farmer/cattle-ai' element = {<CattleAi/>}/>
        </Route>

        {/* Admin Routes */}
        <Route path='/admin-dashboard' element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout/>
          </ProtectedRoute>
        }>
          <Route path='' element = {<AdminDashboard/>}/>
          <Route path='admin/profile' element = {<AdminProfile/>}/>
          <Route path='admin/porters/add-porter' element = {<AddPorter/>}/>
          <Route path='admin/porters/edit-porter/:id' element = {<PorterEdit/>}/>
          <Route path='admin/porters/porters-list' element = {<PortersList/>}/>
          <Route path='admin/farmers/add-farmer' element = {<AddFarmer/>}/>
          <Route path='admin/farmers/edit-farmer/:id' element = {<FarmerEdit/>}/>
          <Route path='admin/farmers/farmers-list' element = {<FarmersList/>}/>
        </Route>


      
        <Route path='' element={<LandingPage/>}/>
        <Route path='login/' element={<Login/>}/>
        <Route path='/not-authorised' element = {<NotAuthorised/>}/>
        <Route path='*' element = {<NotFound/>} />
      </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App
