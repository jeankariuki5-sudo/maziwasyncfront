import React, { useEffect, useState } from 'react'
import api from '../api/api'

const AdminProfile = () => {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const FetchProfile = async () => {
    try {
      const { data } = await api.get("core/auth/me/")
      console.log(data)
      setProfile(data)
    } catch (error) {
      console.error(error)
      setError("Failed to load profile")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    FetchProfile()
  }, [])

  if (loading) return <p className="p-6 text-gray-500">Loading Profile...</p>
  if (error) return <p className="p-6 text-red-500">{error}</p>

  const { username, role } = profile || {}
  const initials = username?.substring(0, 2).toUpperCase() || "AD"

  return (
    <div className='p-4 md:p-6 space-y-5 bg-gray-50 min-h-screen'>
      {/* Header card */}
      <div className="bg-white p-5 rounded-xl shadow flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-800 to-blue-900 text-white flex items-center justify-center text-xl font-bold">
          {initials}
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-800 capitalize">
            {username || "Admin"}
          </h1>
          <p className="text-gray-400 text-sm mt-1 capitalize">{role} &middot; @{username}</p>
        </div>
      </div>

      {/* Admin Information */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-700">Admin Information</h3>
        </div>
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-400">Username</p>
            <p className="font-semibold text-gray-700 mt-1">{username || "--"}</p>
          </div>
          <div>
            <p className="text-gray-400">Role</p>
            <p className="font-semibold text-gray-700 mt-1 capitalize">{role || "--"}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminProfile