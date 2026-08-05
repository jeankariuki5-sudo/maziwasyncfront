import React, { useEffect, useState } from 'react'
import api from '../api/api'

const FarmerProfile = () => {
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

  // Assuming the profile data structure matches your FarmerProfile model
  const { username, role, profile: p } = profile || {}

  // Get initials from farmer profile fields
  const initials = `${p?.first_name?.[0] || ""}${p?.last_name?.[0] || ""}`.toUpperCase()

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount || 0)
  }

  return (
    <div className='p-4 md:p-6 space-y-5 bg-gray-50 min-h-screen'>
      {/* Header card */}
      <div className="bg-white p-5 rounded-xl shadow flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-800 to-blue-900 text-white flex items-center justify-center text-xl font-bold">
          {initials || <i className="bi bi-person-fill text-2xl"></i>}
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-800 capitalize">
            {p?.first_name} {p?.last_name}
          </h1>
          <p className="text-gray-400 text-sm mt-1 capitalize">{role} &middot; @{username}</p>
        </div>
      </div>

      {/* Profile details - Grid with farmer-specific fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className='bg-white p-5 rounded-lg shadow-sm border-t-4 border-green-400 hover:shadow-md transition'>
          <p className="text-sm text-gray-400">Farm Name</p>
          <h2 className='text-xl font-bold text-gray-800 mt-1'>{p?.farm_name || "--"}</h2>
          <i className="bi bi-building text-green-400 text-2xl float-right -mt-8"></i>
        </div>

        <div className='bg-white p-5 rounded-lg shadow-sm border-t-4 border-green-400 hover:shadow-md transition'>
          <p className="text-sm text-gray-400">Farm Size</p>
          <h2 className='text-xl font-bold text-gray-800 mt-1'>
            {p?.farm_size_acres ? `${p.farm_size_acres} acres` : "--"}
          </h2>
          <i className="bi bi-tree text-green-400 text-2xl float-right -mt-8"></i>
        </div>

        <div className='bg-white p-5 rounded-lg shadow-sm border-t-4 border-green-400 hover:shadow-md transition'>
          <p className="text-sm text-gray-400">Number of Cows</p>
          <h2 className='text-xl font-bold text-gray-800 mt-1'>{p?.number_of_cows || 0}</h2>
          <i className="bi bi-droplet text-green-400 text-2xl float-right -mt-8"></i>
        </div>

        <div className='bg-white p-5 rounded-lg shadow-sm border-t-4 border-green-400 hover:shadow-md transition'>
          <p className="text-sm text-gray-400">Membership Number</p>
          <h2 className='text-xl font-bold text-gray-800 mt-1'>{p?.membership_number || "--"}</h2>
          <i className="bi bi-card-list text-green-400 text-2xl float-right -mt-8"></i>
        </div>
      </div>

      {/* Stats Row - Milk delivered and earnings */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className='bg-gradient-to-r from-green-50 to-green-100 p-5 rounded-lg shadow-sm border border-green-200'>
          <p className="text-sm text-gray-600">Total Milk Delivered</p>
          <h2 className='text-2xl font-bold text-green-800 mt-1'>
            {p?.total_milk_delivered || 0} L
          </h2>
          <i className="bi bi-cup-straw text-green-600 text-3xl float-right -mt-10"></i>
        </div>

        <div className='bg-gradient-to-r from-blue-50 to-blue-100 p-5 rounded-lg shadow-sm border border-blue-200'>
          <p className="text-sm text-gray-600">Total Earnings</p>
          <h2 className='text-2xl font-bold text-blue-800 mt-1'>
            {formatCurrency(p?.total_earnings)}
          </h2>
          <i className="bi bi-wallet2 text-blue-600 text-3xl float-right -mt-10"></i>
        </div>
      </div>

      {/* Account Information */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-700">Farmer Information</h3>
        </div>
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-400">First Name</p>
            <p className="font-semibold text-gray-700 mt-1 capitalize">{p?.first_name || "--"}</p>
          </div>
          <div>
            <p className="text-gray-400">Last Name</p>
            <p className="font-semibold text-gray-700 mt-1 capitalize">{p?.last_name || "--"}</p>
          </div>
          <div>
            <p className="text-gray-400">National ID</p>
            <p className="font-semibold text-gray-700 mt-1">{p?.national_id || "--"}</p>
          </div>
          <div>
            <p className="text-gray-400">Date of Birth</p>
            <p className="font-semibold text-gray-700 mt-1">
              {p?.date_of_birth ? new Date(p.date_of_birth).toLocaleDateString() : "--"}
            </p>
          </div>
          <div>
            <p className="text-gray-400">Gender</p>
            <p className="font-semibold text-gray-700 mt-1 capitalize">{p?.gender || "--"}</p>
          </div>
          <div>
            <p className="text-gray-400">Join Date</p>
            <p className="font-semibold text-gray-700 mt-1">
              {p?.join_date ? new Date(p.join_date).toLocaleDateString() : "--"}
            </p>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-700">Contact Information</h3>
        </div>
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-400">Phone Number</p>
            <p className="font-semibold text-gray-700 mt-1">{p?.phone_number || "--"}</p>
          </div>
          <div>
            <p className="text-gray-400">Alternate Phone</p>
            <p className="font-semibold text-gray-700 mt-1">{p?.alternate_phone_number || "--"}</p>
          </div>
          <div>
            <p className="text-gray-400">Email Address</p>
            <p className="font-semibold text-gray-700 mt-1">{p?.email_address || "--"}</p>
          </div>
          <div>
            <p className="text-gray-400">M-Pesa Number</p>
            <p className="font-semibold text-gray-700 mt-1">{p?.mpesa_number || "--"}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FarmerProfile