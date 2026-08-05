import React from 'react'
import { NavLink } from 'react-router-dom'

const SideBar = ({isOpen, setIsOpen}) => {

    const linkClass = ({isActive}) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
           isActive
           ? "bg-green-600 text-white" 
           : "text-gray-200 hover:bg-white/10"
        }`

  return (
    <>
      {isOpen && (
        <div className='fixed inset-40 bg-black/50 md:hidden z-40'
        onClick={() => setIsOpen(false)}></div>
      )}

      <aside
      className={`fixed md:static z-50 top-0 left-0 h-full w-64 bg-gradient-to-br from-green-800 to-blue-900 text-white transform transition-transform duration-300
      ${isOpen? "translate-x-0":"-translate-x-full md:translate-x-6"}`}>

        <div className="p-5">
            <h2 className="text-2xl text-green-600 font-bold mb-8">MaziwaSync</h2>
            <nav className="space-y-2">
                <NavLink to = {"/farmer-dashboard"} end className = {linkClass}>
                <i className="bi bi-speedometer2"></i>
                Dashboard
                </NavLink>

                <NavLink to = {"/farmer-dashboard/farmer/collections"} end className = {linkClass}>
                <i className="bi bi-bucket-fill"></i>
                My Collections
                </NavLink>

                <NavLink to = {"/farmer-dashboard/farmer/notices"} end className = {linkClass}>
                <i className="bi bi-megaphone"></i>
                Notices
                </NavLink>

                <NavLink to = {"/farmer-dashboard/farmer/profile"} end className = {linkClass}>
                <i className="bi bi-person-fill"></i>
                Profile
                </NavLink>

                <NavLink to = {"/farmer-dashboard/farmer/feedback"} end className = {linkClass}>
                <i className="bi bi-chat-dots"></i>
                FeedBack
                </NavLink>

                <NavLink to = {"/farmer-dashboard/farmer/cattle-ai"} end className = {linkClass}>
                <i className="bi bi-robot"></i>
                Cattle AI
                </NavLink>

            </nav>
        </div>

      </aside>
    </>
  )
}

export default SideBar
