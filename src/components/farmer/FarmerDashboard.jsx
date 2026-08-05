import React, { useEffect, useState } from 'react'
import api from '../api/api'

const FarmerDashboard = () => {
  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const FetchDashboard = async () => {
    try {
      const dashboardResponse = await api.get("farmer/dashboard/")
      const profileResponse = await api.get("core/auth/me/")

      console.log("Dashboard data:", dashboardResponse.data)
      console.log("Last collections:", dashboardResponse.data.last_collections)
      console.log("Profile data:", profileResponse.data)
      
      setDashboard({
        ...dashboardResponse.data,
        profile: profileResponse.data.profile,
      })

    } catch (error) {
      setError('Failed to load dashboard')
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    FetchDashboard()
  }, [])

  if (loading) return <p className='p-6 text-gray-500'>Loading dashboard.....</p>
  if (error) return <p className='p-6 text-red-500'>{error}</p>

  const {
    monthly_earnings = 0,
    monthly_litres = 0,
    today_collection = 0,
    total_amount = 0,
    total_collections = 0,
    total_litres = 0,
    profile = {},
    last_collections = []
  } = dashboard || {}

  return (
    <div className='p-4 md:p-6 space-y-5 bg-gray-50 shadow min-h-screen'>
      {/* header */}
      <div className='bg-white p-5 rounded-xl shadow'>
        <h1 className='text-2xl font-bold text-gray-800'>Farmer Dashboard</h1>
        <p className='text-gray-400 text-sm mt-2'>Welcome back, <span className='font-semibold text-gray-600'>{profile?.first_name || ''} {profile?.last_name || ''}</span></p>
        <p className='text-gray-400 text-sm mt-2'>Overview of your milk production</p>
      </div>

      {/* kpi cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
        <div className='bg-white p-5 rounded-lg shadow-sm border-t-4 border-green-400 hover:shadow-md transition'>
          <p className='text-sm text-gray-400'>Monthly Earnings</p>
          <h2 className='text-2xl font-bold text-gray-800 mt-1'>KSH {monthly_earnings}</h2>
          <i className='bi bi-people-fill text-green-400 text-2xl float-right -mt-8'></i>
        </div>

        <div className='bg-white p-5 rounded-lg shadow-sm border-t-4 border-green-400 hover:shadow-md transition'>
          <p className='text-sm text-gray-400'>Monthly Litres</p>
          <h2 className='text-2xl font-bold text-gray-800 mt-1'>{monthly_litres}L</h2>
          <i className='bi bi-journal-check text-green-400 text-2xl float-right -mt-8'></i>
        </div>

        <div className='bg-white p-5 rounded-lg shadow-sm border-t-4 border-green-400 hover:shadow-md transition'>
          <p className='text-sm text-gray-400'>Today's Collection</p>
          <h2 className='text-2xl font-bold text-gray-800 mt-1'>{today_collection}L</h2>
          <i className='bi bi-droplet-fill text-green-400 text-2xl float-right -mt-8'></i>
        </div>

        <div className='bg-white p-5 rounded-lg shadow-sm border-t-4 border-green-400 hover:shadow-md transition'>
          <p className='text-sm text-gray-400'>Total Amount</p>
          <h2 className='text-2xl font-bold text-gray-800 mt-1'>KSH {total_amount}</h2>
          <i className='bi bi-cash-stack text-green-400 text-2xl float-right -mt-8'></i>
        </div>
      </div>

      {/* secondary stats */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <div className='bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition border-l-4 border-green-500'>
          <p className='text-sm text-gray-400'>Total Collections</p>
          <h2 className='text-xl font-bold text-green-600 mt-2'>{total_collections}</h2>
        </div>

        <div className='bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition border-l-4 border-green-500'>
          <p className='text-sm text-gray-400'>Total Litres</p>
          <h2 className='text-xl font-bold text-green-600 mt-2'>{total_litres}L</h2>
        </div>
      </div>

      {/* last collections */}
      <div className='bg-white rounded-xl shadow-sm overflow-hidden'>
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-700">Recent Collections</h3>
        </div>

        {/* desktop table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Porter</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Litres</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Session</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {last_collections && last_collections.length > 0 ? (
                last_collections.map((col) => {
                  // Get porter name from nested porter object
                  const porterName = col.porter ? 
                    `${col.porter.first_name || ''} ${col.porter.last_name || ''}`.trim() || 
                    col.porter.username || 
                    '--' : '--'

                  return (
                    <tr key={col.id} className="hover:bg-gray-50 transition">
                      <td className="px-4 py-3 font-medium text-gray-700 capitalize">{porterName}</td>
                      <td className="px-4 py-3 text-gray-600">{col.litres || 0}L</td>
                      <td className="px-4 py-3 text-gray-600 capitalize">{col.session || '--'}</td>
                      <td className="px-4 py-3 text-gray-500 text-sm">{col.collection_date || '--'}</td>
                      <td className="px-4 py-3 font-semibold text-green-600">KSH {col.total_amount || 0}</td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan="5" className="px-4 py-6 text-center text-gray-400">
                    No collections available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* mobile cards */}
        <div className='md:hidden space-y-2 p-3'>
          {last_collections && last_collections.length > 0 ? (
            last_collections.map((col) => {
              const porterName = col.porter ? 
                `${col.porter.first_name || ''} ${col.porter.last_name || ''}`.trim() || 
                col.porter.username || 
                '--' : '--'

              return (
                <div key={col.id} className='bg-gray-50 rounded-lg p-3'>
                  <div className='flex justify-between items-start'>
                    <div>
                      <p className='font-semibold text-gray-700 capitalize'>{porterName}</p>
                      <p className='text-sm text-gray-500'>{col.litres || 0}L - {col.session || '--'}</p>
                    </div>
                    <p className='text-sm font-semibold text-green-500'>KSH {col.total_amount || 0}</p>
                  </div>
                  <p className='text-sm text-gray-400 mt-1'>{col.collection_date || '--'}</p>
                </div>
              )
            })
          ) : (
            <p className='text-center text-gray-400 py-4'>No collections available</p>
          )}
        </div>
      </div>

      {/* farmer info */}
      <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
        <div className='bg-white p-5 rounded-xl shadow-sm text-center hover:shadow-md transition'>
          <p className='text-xs text-gray-400 uppercase tracking-wide'>Farmer</p>
          <p className='font-semibold text-gray-700 mt-2'>{profile?.first_name || ''} {profile?.last_name || ''}</p>
        </div>

        <div className='bg-white p-5 rounded-xl shadow-sm text-center hover:shadow-md transition'>
          <p className='text-xs text-gray-400 uppercase tracking-wide'>Phone No.</p>
          <p className='font-semibold text-gray-700 mt-2'>{profile?.phone_number || '--'}</p>
        </div>

        <div className='bg-white p-5 rounded-xl shadow-sm text-center hover:shadow-md transition'>
          <p className='text-xs text-gray-400 uppercase tracking-wide'>Farm</p>
          <p className='font-semibold text-gray-700 mt-2'>{profile?.farm_name || '--'}</p>
        </div>
      </div>
    </div>
  )
}

export default FarmerDashboard