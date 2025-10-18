import React, { useState } from "react";
import { FiUser, FiLock, FiMail, FiPhone, FiBook, FiAward, FiKey, FiArrowLeft } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export default function Registration({ onNavigateToLogin }) {
  const [formData, setFormData] = useState({
    role: "",
    fullName: "",
    email: "",
    password: "",
    phoneNumber: "",
    rollNumber: "",
    course: "",
    year: "",
    employeeId: "",
    department: "",
    designation: "",
    adminId: "",
    accessLevel: ""
  });

  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.role) newErrors.role = "Role is required";
    if (!formData.fullName) newErrors.fullName = "Full name is required";
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (!formData.phoneNumber) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Phone number must be 10 digits";
    }

    if (formData.role === "student") {
      if (!formData.rollNumber) newErrors.rollNumber = "Roll number is required";
      if (!formData.course) newErrors.course = "Course is required";
      if (!formData.year) newErrors.year = "Year is required";
    } else if (formData.role === "faculty") {
      if (!formData.employeeId) newErrors.employeeId = "Employee ID is required";
      if (!formData.department) newErrors.department = "Department is required";
      if (!formData.designation) newErrors.designation = "Designation is required";
    } else if (formData.role === "administration") {
      if (!formData.adminId) newErrors.adminId = "Admin ID is required";
      if (!formData.accessLevel) newErrors.accessLevel = "Access level is required";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      console.log("Registration Data:", JSON.stringify(formData, null, 2));
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        onNavigateToLogin(); // Redirect to login after success
      }, 2000);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-gray-900 via-neutral-900 to-slate-800 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl w-full"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Back to Login */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white px-6 py-8 rounded-2xl bg-gradient-to-b from-black/40 via-white/2 to-black/20 shadow-2xl"
          >
            <button
              onClick={onNavigateToLogin}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8"
            >
              <FiArrowLeft className="w-4 h-4" />
              Back to Login
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="3" width="18" height="18" rx="4" fill="white" opacity="0.06" />
                  <path d="M7 11h10M7 15h6" stroke="#0EA5A4" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-semibold">Suraksha</h1>
                <p className="text-sm text-slate-400">Create Your Account</p>
              </div>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight mb-4">
              Join <span className="text-emerald-400">Suraksha</span>
              <br /> Platform Today
            </h2>

            <p className="text-slate-300 mb-6">Create your account and get access to intelligent scheduling, real-time updates, and collaborative tools for educational institutions.</p>

            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-white/3 border-l-4 border-emerald-400">
                <div className="text-sm font-medium  text-gray-700">Multiple Roles</div>
                <div className="text-xs text-slate-400 mt-1">Student, Faculty, or Administration</div>
              </div>
              <div className="p-4 rounded-lg bg-white/3 border-l-4 border-cyan-400">
                <div className="text-sm font-medium  text-gray-700">Secure Access</div>
                <div className="text-xs text-slate-400 mt-1">Your data is protected with encryption</div>
              </div>
              <div className="p-4 rounded-lg bg-white/3 border-l-4 border-purple-400">
                <div className="text-sm font-medium text-gray-700">Instant Access</div>
                <div className="text-xs text-slate-400 mt-1">Get started immediately after registration</div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Registration Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-white/3 to-white/2 shadow-2xl border border-white/6"
          >
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-white">Create Account</h3>
              <p className="text-sm text-slate-400">Fill in your details to get started</p>
            </div>

            {/* Success Message */}
            <AnimatePresence>
              {showSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mb-6 p-3 rounded-lg bg-emerald-500/20 border border-emerald-500/30"
                >
                  <div className="flex items-center gap-2 text-emerald-400">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm">Registration successful! Redirecting to login...</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role Selection */}
              <div>
                <label className="text-xs text-slate-400 mb-2 block">Select Role *</label>
                <div className="flex items-center gap-2 bg-white/3 rounded-md px-3 py-2 border border-transparent focus-within:border-emerald-400">
                  <FiUser className="text-slate-300 w-4 h-4" />
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="bg-transparent outline-none text-white w-full"
                  >
                    <option value="">Choose your role</option>
                    <option value="student">Student</option>
                    <option value="faculty">Faculty</option>
                    <option value="administration">Administration</option>
                  </select>
                </div>
                {errors.role && <div className="text-xs text-rose-400 mt-1">{errors.role}</div>}
              </div>

              {/* Common Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 mb-2 block">Full Name *</label>
                  <div className="flex items-center gap-2 bg-white/3 rounded-md px-3 py-2 border border-transparent focus-within:border-emerald-400">
                    <FiUser className="text-slate-300 w-4 h-4" />
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="bg-transparent outline-none text-white placeholder:text-slate-500 w-full"
                      placeholder="Enter full name"
                    />
                  </div>
                  {errors.fullName && <div className="text-xs text-rose-400 mt-1">{errors.fullName}</div>}
                </div>

                <div>
                  <label className="text-xs text-slate-400 mb-2 block">Email *</label>
                  <div className="flex items-center gap-2 bg-white/3 rounded-md px-3 py-2 border border-transparent focus-within:border-emerald-400">
                    <FiMail className="text-slate-300 w-4 h-4" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="bg-transparent outline-none text-white placeholder:text-slate-500 w-full"
                      placeholder="Enter email address"
                    />
                  </div>
                  {errors.email && <div className="text-xs text-rose-400 mt-1">{errors.email}</div>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 mb-2 block">Password *</label>
                  <div className="flex items-center gap-2 bg-white/3 rounded-md px-3 py-2 border border-transparent focus-within:border-emerald-400">
                    <FiLock className="text-slate-300 w-4 h-4" />
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="bg-transparent outline-none text-white placeholder:text-slate-500 w-full"
                      placeholder="Enter password"
                    />
                  </div>
                  {errors.password && <div className="text-xs text-rose-400 mt-1">{errors.password}</div>}
                </div>

                <div>
                  <label className="text-xs text-slate-400 mb-2 block">Phone Number *</label>
                  <div className="flex items-center gap-2 bg-white/3 rounded-md px-3 py-2 border border-transparent focus-within:border-emerald-400">
                    <FiPhone className="text-slate-300 w-4 h-4" />
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      className="bg-transparent outline-none text-white placeholder:text-slate-500 w-full"
                      placeholder="10-digit phone number"
                      maxLength="10"
                    />
                  </div>
                  {errors.phoneNumber && <div className="text-xs text-rose-400 mt-1">{errors.phoneNumber}</div>}
                </div>
              </div>

              {/* Dynamic Fields Based on Role */}
              <AnimatePresence>
                {formData.role === "student" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4"
                  >
                    <div>
                      <label className="text-xs text-slate-400 mb-2 block">Roll Number *</label>
                      <div className="flex items-center gap-2 bg-white/3 rounded-md px-3 py-2 border border-transparent focus-within:border-emerald-400">
                        <FiBook className="text-slate-300 w-4 h-4" />
                        <input
                          type="text"
                          name="rollNumber"
                          value={formData.rollNumber}
                          onChange={handleChange}
                          className="bg-transparent outline-none text-white placeholder:text-slate-500 w-full"
                          placeholder="Roll number"
                        />
                      </div>
                      {errors.rollNumber && <div className="text-xs text-rose-400 mt-1">{errors.rollNumber}</div>}
                    </div>

                    <div>
                      <label className="text-xs text-slate-400 mb-2 block">Course *</label>
                      <div className="flex items-center gap-2 bg-white/3 rounded-md px-3 py-2 border border-transparent focus-within:border-emerald-400">
                        <FiAward className="text-slate-300 w-4 h-4" />
                        <input
                          type="text"
                          name="course"
                          value={formData.course}
                          onChange={handleChange}
                          className="bg-transparent outline-none text-white placeholder:text-slate-500 w-full"
                          placeholder="Course name"
                        />
                      </div>
                      {errors.course && <div className="text-xs text-rose-400 mt-1">{errors.course}</div>}
                    </div>

                    <div>
                      <label className="text-xs text-slate-400 mb-2 block">Year *</label>
                      <div className="flex items-center gap-2 bg-white/3 rounded-md px-3 py-2 border border-transparent focus-within:border-emerald-400">
                        <FiAward className="text-black w-4 h-4" />
                        <select
                          name="year"
                          value={formData.year}
                          onChange={handleChange}
                          className="bg-transparent outline-none text-gray-600 w-full"
                        >
                          <option value="">Select year</option>
                          <option value="1">First Year</option>
                          <option value="2">Second Year</option>
                          <option value="3">Third Year</option>
                          <option value="4">Fourth Year</option>
                        </select>
                      </div>
                      {errors.year && <div className="text-xs text-rose-400 mt-1">{errors.year}</div>}
                    </div>
                  </motion.div>
                )}

                {formData.role === "faculty" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4"
                  >
                    <div>
                      <label className="text-xs text-slate-400 mb-2 block">Employee ID *</label>
                      <div className="flex items-center gap-2 bg-white/3 rounded-md px-3 py-2 border border-transparent focus-within:border-emerald-400">
                        <FiKey className="text-slate-300 w-4 h-4" />
                        <input
                          type="text"
                          name="employeeId"
                          value={formData.employeeId}
                          onChange={handleChange}
                          className="bg-transparent outline-none text-white placeholder:text-slate-500 w-full"
                          placeholder="Employee ID"
                        />
                      </div>
                      {errors.employeeId && <div className="text-xs text-rose-400 mt-1">{errors.employeeId}</div>}
                    </div>

                    <div>
                      <label className="text-xs text-slate-400 mb-2 block">Department *</label>
                      <div className="flex items-center gap-2 bg-white/3 rounded-md px-3 py-2 border border-transparent focus-within:border-emerald-400">
                        <FiBook className="text-slate-300 w-4 h-4" />
                        <input
                          type="text"
                          name="department"
                          value={formData.department}
                          onChange={handleChange}
                          className="bg-transparent outline-none text-white placeholder:text-slate-500 w-full"
                          placeholder="Department"
                        />
                      </div>
                      {errors.department && <div className="text-xs text-rose-400 mt-1">{errors.department}</div>}
                    </div>

                    <div>
                      <label className="text-xs text-slate-400 mb-2 block">Designation *</label>
                      <div className="flex items-center gap-2 bg-white/3 rounded-md px-3 py-2 border border-transparent focus-within:border-emerald-400">
                        <FiAward className="text-slate-300 w-4 h-4" />
                        <input
                          type="text"
                          name="designation"
                          value={formData.designation}
                          onChange={handleChange}
                          className="bg-transparent outline-none text-white placeholder:text-slate-500 w-full"
                          placeholder="Designation"
                        />
                      </div>
                      {errors.designation && <div className="text-xs text-rose-400 mt-1">{errors.designation}</div>}
                    </div>
                  </motion.div>
                )}

                {formData.role === "administration" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    <div>
                      <label className="text-xs text-slate-400 mb-2 block">Admin ID *</label>
                      <div className="flex items-center gap-2 bg-white/3 rounded-md px-3 py-2 border border-transparent focus-within:border-emerald-400">
                        <FiKey className="text-slate-300 w-4 h-4" />
                        <input
                          type="text"
                          name="adminId"
                          value={formData.adminId}
                          onChange={handleChange}
                          className="bg-transparent outline-none text-white placeholder:text-slate-500 w-full"
                          placeholder="Admin ID"
                        />
                      </div>
                      {errors.adminId && <div className="text-xs text-rose-400 mt-1">{errors.adminId}</div>}
                    </div>

                    <div>
                      <label className="text-xs text-slate-400 mb-2 block">Access Level *</label>
                      <div className="flex items-center gap-2 bg-white/3 rounded-md px-3 py-2 border border-transparent focus-within:border-emerald-400">
                        <FiAward className="text-slate-300 w-4 h-4" />
                        <select
                          name="accessLevel"
                          value={formData.accessLevel}
                          onChange={handleChange}
                          className="bg-transparent outline-none text-white w-full"
                        >
                          <option value="">Select access level</option>
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                        </select>
                      </div>
                      {errors.accessLevel && <div className="text-xs text-rose-400 mt-1">{errors.accessLevel}</div>}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 font-semibold text-black shadow-inner mt-4 hover:from-emerald-300 hover:to-cyan-300 transition-all"
              >
                Create Account
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-xs text-slate-500">
                Already have an account?{" "}
                <button
                  onClick={onNavigateToLogin}
                  className="text-emerald-400 hover:text-emerald-300 underline"
                >
                  Sign in here
                </button>
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}