import React, { useState } from 'react'
import api from '../api/api'
import ReactMarkdown from "react-markdown"

const CattleAi = () => {
    const [form,setForm]=useState({
        Animal:"cow",
        Temperature:"",
        Age:"",
        Description:""
    })

    const [result,setResult]=useState(null)
    const [loading,setLoading]=useState(false)
    const [error,setError]=useState("")

    // function that will handle change in the form
    const handleChange=(e)=>{
        setForm({...form,[e.target.name]: e.target.value})
    }
    const HandleSubmit=async (e) => {
        e.preventDefault()
        setLoading(true)
        setError("")
        setResult(null)

        const payload={
            ...form,
            Temperature:Number(form.Temperature),
            Age:Number(form.Age)
        }
        try {
            const{data}=await api.post("farmer/predict/",payload)
            console.log(data)
            setResult(data)
            
            
        } catch (error) {
            setError("Prediction Failed")
            console.log("Status:", error.response?.status)
            console.log("Data:", error.response?.data)
            console.log("Message:", error.message)
            
        }finally{
            setLoading(false)
        }
    }
  return (
    <div className='grid xl:grid-cols-5 gap-6 p-6'>
        <div className='xl:col-span-22 card'>
            <h2 className='text-2xl font-bold mb-4'>Cattle Ai</h2>
            {error && <div className='bg-red-100 text-red-600 p-2 rounded mb-3'>{error}</div>}
            <form action="" onSubmit={HandleSubmit} className='space-y-4'>
                <select name="Animal" value={form.Animal}
                onChange={handleChange} id=""
                className='milk-input'>
                    <option value="">Select Animal</option>
                    <option value="cow">Cow</option>
                    <option value="goat">Goat</option>
                    <option value="sheep">Sheep</option>
                </select>
                <input type="number" name="Temperature" placeholder='Temperature F' required value={form.Temperature}
                onChange={handleChange} className='milk-input' />

                <input type="number" name='Age' id='' placeholder='Age' required className='milk-input' value={form.Age} onChange={handleChange} />

                <textarea name="Description" rows={4} placeholder='Describe symptoms of your cattle...'
                value={form.Description} onChange={handleChange} required className='milk-input' id=""></textarea>

                <button  type="submit" className='milk-btn w-full' disabled={loading}>
                    {loading? "Analysing...":"Predict"}
                </button>
            </form>
        </div>
        <div className='xl:col-span-3 space-y-4'>
            {result && (
                <>
                <div className='card'>
                    <h3 className='font-semibold'>Disease</h3>
                    <p className='text-2xl text-green-600 capitalize font-bold'>{result.predicted_disease}</p>
                </div>
                <div className='card'>
                    <h3 className='font-semibold mb-2'>Symptoms</h3>
                    <div className='flex flex-wrap gap-2'>
                        {result.extracted_symptoms_by_ai?.map((item,i)=>(
                            <span key={i} className='bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm'>
                                {item}
                            </span>
                        ))}
                    </div>
                </div>
                <div className='card'>
                    <h3 className='font-semibold mb-2'>treatment</h3>
                    <ReactMarkdown>
                        {result.treatement_recommendation}
                    </ReactMarkdown>
                </div>
                </>
            )}
        </div>
      
    </div>
  )
}

export default CattleAi