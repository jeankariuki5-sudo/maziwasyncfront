import React, { useEffect, useState } from 'react'
import api from '../api/api'

const PorterProfile = () => {

    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const FetchProfile = async () => {
        try {
            const { data } = await api.get("core/auth/me/")
            console.log(data)
            setProfile(data)
        } catch (error) {
            console.error();
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        FetchProfile()
    }, [])

    if (loading) return <p className="p-6 text-gray-500">loading Profile...</p>
    if (error) return <p className="p-6 text-red-500">{error}</p>

    const { username, role, profile: p } = profile

    const initials = `${p?.first_name?.[0] || ""}${p?.last_name?.[0] || ""}`.toUpperCase()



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

            {/* Profile details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className='bg-white p-5 rounded-lg shadow-sm border-t-4 border-green-400 hover:shadow-md transition'>
                    <p className="text-sm text-gray-400">Employee ID</p>
                    <h2 className='text-xl font-bold text-gray-800 mt-1'>{p?.employee_id || "--"}</h2>
                    <i className="bi bi-person-badge text-green-400 text-2xl font-right -mt-8"></i>
                </div>

                <div className='bg-white p-5 rounded-lg shadow-sm border-t-4 border-green-400 hover:shadow-md transition'>
                    <p className="text-sm text-gray-400">Route</p>
                    <h2 className='text-xl font-bold text-gray-800 mt-1'>{p?.route_name || "--"}</h2>
                    <i className="bi bi-signpost-split text-green-400 text-2xl font-right -mt-8"></i>
                </div>

                <div className='bg-white p-5 rounded-lg shadow-sm border-t-4 border-green-400 hover:shadow-md transition'>
                    <p className="text-sm text-gray-400">Username</p>
                    <h2 className='text-xl font-bold text-gray-800 mt-1'>{username || "--"}</h2>
                    <i className="bi bi-person-lines-fill text-green-400 text-2xl font-right -mt-8"></i>
                </div>

                <div className='bg-white p-5 rounded-lg shadow-sm border-t-4 border-green-400 hover:shadow-md transition'>
                    <p className="text-sm text-gray-400">Role</p>
                    <h2 className='text-xl font-bold text-gray-800 mt-1 capitalize'>{role || "--"}</h2>
                    <i className="bi bi-shield-check text-green-400 text-2xl font-right -mt-8"></i>
                </div>
            </div>

            {/* Account info */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-4 border-b border-gray-100">
                    <h3 className="font-semibold text-gray-700">Account Information</h3>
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
                        <p className="text-gray-400">Employee ID</p>
                        <p className="font-semibold text-gray-700 mt-1">{p?.employee_id || "--"}</p>
                    </div>
                    <div>
                        <p className="text-gray-400">Assigned Route</p>
                        <p className="font-semibold text-gray-700 mt-1">{p?.route_name || "--"}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PorterProfile
