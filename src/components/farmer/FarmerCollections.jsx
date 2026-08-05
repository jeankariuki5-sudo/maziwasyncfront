import React, { useEffect, useState } from 'react'
import api from '../api/api'

const FarmerCollections = () => {

    const [collections, setCollections] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const FetchCollections = async () => {
        try {
            const res = await api.get("farmer/collections")
            console.log(res.data)
            setCollections(res.data)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        FetchCollections()
    }, [])

    if (loading) return <div className="text-gray-500 font-bold">Loading collections...</div>
    if (error) return <div className="text-red-500 font-bold">{error}</div>

    const {
        collection_date,
        farmer_name,
        id,
        litres,
        national_id,
        price_per_litre,
        session,
        total_amount
    } = collections

    return (
        <div className='container mx-auto px-4 py-8 bg-gray-50'>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Farmer Collections</h2>

            {collections.length === 0 ? (
                <div className="bg-gray-100 border border-gray-200 rounded-lg p-8 text-center">
                    <p className="text-gray-700 font-medium">No Collections Found</p>
                </div>
            ) : (
                <div className="bg-white rounded-lg shadow-lg">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className='bg-gradient-to-r from-blue-100 to-blue-100'>
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 Uppercase tracking-wider">DATE</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 Uppercase tracking-wider">SESSION</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 Uppercase tracking-wider">LITRES</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 Uppercase tracking-wider">PRICE</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 Uppercase tracking-wider">AMOUNT</th>
                                </tr>
                            </thead>

                            <tbody className="bg-white divide-y divide-gray-200">
                                {collections?.map((col) => (
                                    <tr key={col.id}
                                        className={`hover:bg-blue-50`}>
                                        <td className="px-6 py-4 text-sm text-gray-800">{col.collection_date}</td>
                                        <td className="px-6 py-4 text-sm text-gray-800">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${col.session === "MORNING"
                                                ? "bg-blue-100 text-blue-700"
                                                : "bg-orange-100 text-orange-700"}`}>
                                                {col.session}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-800">{col.litres}</td>
                                        <td className="px-6 py-4 text-sm text-gray-800">{col.price_per_litre}</td>
                                        <td className="px-6 py-4 text-sm text-gray-800">{col.total_amount}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

        </div>
    )
}

export default FarmerCollections
