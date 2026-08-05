import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../api/api";

const AddPorter = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        first_name: "",
        last_name: "",
        phone_number: "",
        national_id: "",
        employee_id: "",
        route_name: "",
        username: "",
        email: "",
        password: "",
        role: "porter",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async e => {
        e.preventDefault();
        setLoading(true);

        try {
            await api.post("core/auth/register/", form);
            toast.success("Porter added successfully");
            setTimeout(() => navigate("/admin-dashboard/admin/porters/porters-list"), 1000);
        } catch (err) {
            const error = err.response?.data;
            toast.error(
                error ? Object.values(error).flat().join(" ") : "Failed to add porter"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-6">
            <div className="max-w-5xl mx-auto">
                {/* ── Header ── */}
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => navigate("/admin-dashboard/admin/porters/porters-list")}
                        className="group flex items-center gap-2 px-4 py-2 text-sm font-medium text-teal-700 bg-white/80 backdrop-blur-sm rounded-lg shadow-sm hover:shadow-md hover:bg-white transition-all duration-200"
                    >
                        <svg className="w-4 h-4 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back
                    </button>
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800">Add New Porter</h2>
                        <p className="text-sm text-gray-500 mt-1">Create a new porter account</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl shadow-emerald-100/50 overflow-hidden">
                    {/* Form Header */}
                    <div className="bg-gradient-to-r from-teal-600 to-green-600 px-8 py-5">
                        <h3 className="text-white font-semibold text-lg">Porter Registration Form</h3>
                        <p className="text-teal-100 text-sm mt-1">Fill in all required fields</p>
                    </div>

                    <div className="p-8 space-y-8">
                        {/* ── Personal Information ── */}
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-1 h-6 bg-teal-500 rounded-full"></div>
                                <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Personal Information</h4>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        First Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        name="first_name"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200"
                                        value={form.first_name}
                                        onChange={handleChange}
                                        required
                                        placeholder="John"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Last Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        name="last_name"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200"
                                        value={form.last_name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Phone Number <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        name="phone_number"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200"
                                        value={form.phone_number}
                                        onChange={handleChange}
                                        required
                                        placeholder="+254 700 000 000"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* ── Additional Info ── */}
                        <div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        National ID <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        name="national_id"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200"
                                        value={form.national_id}
                                        onChange={handleChange}
                                        required
                                        placeholder="12345678"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Employee ID <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        name="employee_id"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200"
                                        value={form.employee_id}
                                        onChange={handleChange}
                                        required
                                        placeholder="EMP-001"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Route <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        name="route_name"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200"
                                        value={form.route_name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Route A - Morning"
                                    />
                                </div>
                            </div>
                        </div>

                        <hr className="border-gray-100" />

                        {/* ── Login Credentials ── */}
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-1 h-6 bg-teal-500 rounded-full"></div>
                                <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Login Credentials</h4>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Username <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        name="username"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200"
                                        value={form.username}
                                        onChange={handleChange}
                                        required
                                        placeholder="johndoe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Email <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        name="email"
                                        type="email"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Password <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        name="password"
                                        type="password"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all duration-200"
                                        value={form.password}
                                        onChange={handleChange}
                                        required
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* ── Submit ── */}
                        <div className="flex justify-end pt-4 border-t border-gray-100">
                            <button
                                disabled={loading}
                                className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-teal-600 to-green-600 text-white font-medium rounded-lg shadow-md hover:shadow-lg hover:from-teal-700 hover:to-green-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200"
                            >
                                {loading ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                        </svg>
                                        Add Porter
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddPorter;