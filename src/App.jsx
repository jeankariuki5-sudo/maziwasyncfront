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


function App() {


  return (
    <Router>
      <AuthProvider>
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
