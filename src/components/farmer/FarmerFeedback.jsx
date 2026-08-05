import React, { useEffect, useState } from 'react'
import api from '../api/api'

/**
 * FarmerFeedback Component
 * Allows farmer to view, add, edit, and delete feedback submissions
 */
const FarmerFeedback = () => {
  // --- State Management ---
  const [feedbacks, setFeedback] = useState([])     // Stores list of all feedback
  const [loading, setLoading] = useState(true)      // Tracks loading state for API calls
  const [error, setError] = useState("")            // Stores error messages for display
  const [success,setSuccess]=useState("")
  // Form control states
  const [showForm, setShowForm] = useState(false)   // Toggles add/edit form visibility
  const [edditingid, setEdditingId] = useState(null)// Holds ID when editing, null for new

  // Form input values
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  /**
   * Fetch all feedback records from API
   * Runs once when component loads
   */
  const FetchFeedack = async () => {
    setLoading(true)
    setError("") // Clear old errors before new request
    try {
      const { data } = await api.get("/farmer/feedback/")
      console.log("Feedback data:", data)
      setFeedback(data)
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to load feedback"
      setError(msg)
      console.log("Fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  // Load data when component first mounts
  useEffect(() => {
    FetchFeedack()
  }, [])

  /**
   * Delete a single feedback entry
   * @param {number} id - ID of feedback to delete
   */
  const HandleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this feedback?")
    if (!confirmDelete) return

    setError("")
    try {
      await api.delete(`/farmer/feedback/${id}`)
      FetchFeedack() // Refresh list after delete
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to delete feedback"
      setError(msg)
      console.log("Delete error:", err)
    }
  }

  /**
   * Reset form fields and hide form
   */
  const HandleCancel = () => {
    setTitle("")
    setDescription("")
    setEdditingId(null)
    setShowForm(false)
    setError("")
  }

  /**
   * Populate form with selected feedback data for editing
   * @param {Object} item - Feedback object to edit
   */
  const HandleEdit = (item) => {
    setTitle(item.title)
    setDescription(item.description)
    setEdditingId(item.id)
    setShowForm(true)
    setError("")
  }

  /**
   * Handle form submit: create new OR update existing feedback
   */
  const HandleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    const payload = { title, description } // Send clean object to API

    try {
      if (edditingid) {
        // Update existing feedback
        await api.patch(`/farmer/feedback/${edditingid}/`, payload)
      } else {
        // Create new feedback
        await api.post("/farmer/feedback/", payload)
      }
      FetchFeedack()  // Refresh list with latest data
      HandleCancel()  // Reset & close form on success
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to save feedback"
      setError(msg)
      console.log("Submit error:", err)
    }
  }

  // --- Loading & Error States ---
  if (loading) return <p className='p-6 text-gray-500'>Loading feedback...</p>
  if (error) return <p className='p-6 text-red-500 font-medium'>{error}</p>

  return (
    <div className='p-4 md:p-4 space-y-6'>
      {/* Page Header */}
      <div className='flex justify-between items-center flex-wrap gap-2'>
        <div>
          <h1 className='text-2xl font-bold text-gray-800'>Feedbacks</h1>
          <p className='text-gray-600'>View and submit feedback</p>
        </div>
        <button
          className='bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded-lg'
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Close Form" : "Add Feedback"}
        </button>
      </div>

      {/* Error Message Display */}
      {error && <div className='p-3 bg-red-50 text-red-600 rounded-lg border border-red-200'>{error}</div>}

      {/* Add / Edit Feedback Form */}
      {showForm && (
        <div className='bg-white p-4 rounded-xl border border-gray-200 shadow-sm'>
          <h2 className='font-semibold mb-4 text-gray-800'>
            {edditingid ? "Edit Feedback" : "New Feedback"}
          </h2>
          <form onSubmit={HandleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder='Feedback title'
              className="w-full border border-green-500 rounded-lg p-3"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <textarea
              rows="4"
              placeholder="Write your feedback"
              className='w-full border border-green-500 rounded-lg p-3'
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            ></textarea>

            <div className='flex gap-3'>
              <button
                type='submit'
                className='bg-green-600 text-white hover:bg-green-700 px-5 py-2 rounded-lg'
              >
                {edditingid ? "Update" : "Submit"}
              </button>
              <button
                type='button'
                onClick={HandleCancel}
                className='bg-gray-200 text-gray-800 hover:bg-gray-300 px-5 py-2 rounded-lg'
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Feedback List */}
      {feedbacks?.length === 0 ? (
        <div className='bg-white rounded-xl text-center text-gray-500 p-4 border border-gray-200'>
          No feedback submitted
        </div>
      ) : (
        feedbacks.map((item) => (
          <div key={item.id} className='bg-green-50 rounded-xl p-4 hover:bg-green-100 hover:shadow-sm transition'>
            <div className='flex justify-between items-start mb-3'>
              <h3 className='font-semibold text-gray-800'>{item.title}</h3>
              {/* Status badge with color coding */}
              <span className={`text-xs px-3 py-1 rounded-full font-medium
                ${item.status === "Resolved"
                  ? "bg-green-100 text-green-700"
                  : item.status === "Rejected"
                    ? "bg-red-100 text-red-700"
                    : "bg-yellow-100 text-yellow-700"
                }
              `}>
                {item.status}
              </span>
            </div>
            <p className='text-gray-600 mb-3'>{item.description}</p>
            {/* Action Buttons */}
            <div className='flex flex-wrap gap-2 mb-3'>
              <button
                className='px-3 py-1 rounded-lg bg-blue-100 text-blue-700 text-sm hover:bg-blue-200'
                onClick={() => HandleEdit(item)}
              >
                <i className='bi bi-pencil-square me-1'></i> Edit
              </button>
              <button
                className='px-3 py-1 rounded-lg bg-red-100 text-red-700 text-sm hover:bg-red-200'
                onClick={() => HandleDelete(item.id)}
              >
                <i className='bi bi-trash me-1'></i> Delete
              </button>
            </div>
            {/* Date Display */}
            <span className='text-blue-600 text-sm'>
              <i className='bi bi-calendar3 me-1'></i> {item.created_at}
            </span>
          </div>
        ))
      )}
    </div>
  )
}

export default FarmerFeedback