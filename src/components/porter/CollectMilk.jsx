import React, { useEffect, useState } from 'react'
import api from '../api/api'

const CollectMilk = () => {

    const [national_id, setNationalId] = useState("")
    const [litres, setLitres] = useState("")
    const [session, setSession] = useState("")

    const [dashboard, setDashboard] = useState(null)

    // ui hooks
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState("")
    const [error, setError] = useState("")

    const FetchDashboard = async () => {
        try {
            const {data} = await api.get("collector/dashboard/")
            // console.log(data)
            setDashboard(data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() =>{
        FetchDashboard()
    }, [])

    // function to handle submit
    const HandleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError("")
        setSuccess("")

        // preparing our data
        const data = {
            national_id : national_id,
            litres : Number(litres),
            session : session
        }

        try {
            const res = await api.post("collector/milk-collections/add/", data)
            console.log(res)
            if (res?.data.error){
                setLoading(false)
                setSuccess("")
                setError(res?.data.error)
                return
            }

            setSuccess(`${res?.data?.message} for ${res?.data?.farmer}`)
            setNationalId("")
            setLitres("")
            FetchDashboard()

        } catch (error) {
            setError(error.response?.data?.message)
            setLoading(false)
        }
    }


    return (
        <div className='grid grid-cols-1 xl:grid-cols-5 gap-6 p-6'>
            <div className="xl:col-span-3 card">
                <h2 className="text-3xl font-bold mb-6">Milk Collection</h2>
                {success && (
                    <div className='mt-5 p-3 rounded-lg bg-green-100 text-green-700'>
                        {success}
                    </div>
                )}

                {error && (
                    <div className='mt-5 p-3 rounded-lg bg-red-100 text-red-700'>
                        {error}
                    </div>
                )}

                <form onSubmit={HandleSubmit}>
                    <div>
                        <label htmlFor="" className='form-label'>Farmer ID</label>
                        <input type="text" className='milk-input' placeholder='National ID' required value={national_id}
                            onChange={(e) => setNationalId(e.target.value)} />
                    </div>

                    <div>
                        <label htmlFor="" className='form-label'>Litres Collected</label>
                        <input type="number" className='milk-input' placeholder='55' aria-required
                            onChange={(e) => setLitres(e.target.value)} />
                    </div>

                    <div>
                        <label htmlFor="" className='form-label'>Select Session</label>
                        <select className='milk-input' value={session} onChange={(e) => setSession(e.target.value)}>
                            <option value="MORNING">Morning</option>
                            <option value="EVENING">Evening</option>
                        </select>
                    </div>
                    <button type='submit' disabled={loading} className='milk-btn mt-4'>
                        {loading ? "saving..." : "Record collection"}
                    </button>
                </form>
            </div>

            <div className="space-y-6 xl:col-span-2">
                <div className="card">
                    <h3 className="text-lg font-semibpld mb-4">Today's Summary</h3>
                    <div className="stat-card">
                        <p className="stat-label">Farmers</p>
                        <p className="stat-value">{dashboard?.assigned_farmers}</p>
                    </div>
                    <div className="stat-card">
                        <p className="stat-label">Collections</p>
                        <p className="stat-value">{dashboard?.total_collections_today}</p>
                    </div>
                    <div className="stat-card">
                        <p className="stat-label">Litres</p>
                        <p className="stat-value">{dashboard?.total_litres_today}</p>
                    </div>
                    <div className="stat-card">
                        <p className="stat-label">Revenue</p>
                        <p className="stat-value">{dashboard?.total_amount_today}</p>
                    </div>

                </div>
                <div className="card">
                    <h3 className="text-lg font-semibold mb-3">
                    <p>{dashboard?.date || "--"}</p> 
                    </h3>
                </div>
            </div>
        </div>
    )
}

export default CollectMilk
