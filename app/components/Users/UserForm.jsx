"use client"

import React, { useState } from "react"
import Input from "../ui/Input"
import Button from "../ui/Button"
import Select from "../ui/Select"
import { userService } from "@/app/services"

const UserForm = ({
  setShowModal,
  formData,
  setFormData,
  isEdit = false,
  showToast,
  getUsersData,
  userId,
}) => {
  const [error, setError] = useState({})
  const [buttonLoading, setButtonLoading] = useState(false)

  // Validation rules
  const validateField = (name, value) => {
    switch (name) {
      case "fullName":
        if (!value || value.trim() === "") return "Full Name is required"
        if (value.length < 2) return "Name must be at least 2 characters"
        return ""
      case "email":
        if (!value) return "Email is required"
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(value)) return "Invalid email address"
        return ""
      case "role":
        if (!value) return "Role is required"
        return ""
      default:
        return ""
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    const fieldError = validateField(name, value)
    setError((prev) => ({ ...prev, [name]: fieldError }))
  }

  const validateForm = () => {
    const errors = {}
    errors.fullName = validateField("fullName", formData.fullName)
    errors.email = validateField("email", formData.email)
    errors.role = validateField("role", formData.role)
    setError(errors)
    return !Object.values(errors).some((err) => err !== "")
  }

  console.log(formData)
  const handleSubmit = async () => {
    if (!validateForm()) {
      showToast("Please fill all required fields", "error")
      return
    }

    setButtonLoading(true)
    try {
      const payload = {
        fullName: formData.fullName,
        email: formData.email,
        role: formData.role,
        isActive: formData.isActive ?? true,
      }

      const response = isEdit
        ? await userService.updateUser(userId, payload)
        : await userService.createUser(payload)

      if (response?.success === false) {
        if (Array.isArray(response?.errors)) {
          response.errors.forEach((err) => {
            setError((prev) => ({ ...prev, [err.field]: err.message }))
          })
        } else {
          showToast(response?.message, "error")
        }
      } else {
        showToast(
          isEdit ? "User updated successfully!" : "User created successfully!",
          "success"
        )
        setError({})
        setFormData({ fullName: "", email: "", role: "user", isActive: true })
        setShowModal(false)
        getUsersData(1, "") // refresh list
      }
    } catch (err) {
      showToast(err.message || "Something went wrong", "error")
    } finally {
      setButtonLoading(false)
    }
  }

  return (
    <div className="space-y-6 pb-28">
      {/* Form Fields */}
      <div className="space-y-4">
        <Input
          label="Full Name"
          placeholder="Enter full name"
          name="fullName"
          value={formData.fullName || ""}
          onChange={handleChange}
          error={error?.fullName}
          required
        />

        <Input
          label="Email"
          placeholder="Enter email address"
          name="email"
          type="email"
          value={formData.email || ""}
          onChange={handleChange}
          error={error?.email}
          required
        />
        
      </div>

      {/* Actions */}
      <div className="sticky bottom-0 left-0 right-0 flex items-center justify-end space-x-3 pt-4 pb-4 bg-white border-t border-gray-200 z-10">
        <button
          onClick={() => setShowModal(false)}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
        >
          Cancel
        </button>
        <Button
          onClick={handleSubmit}
          disabled={Object.values(error).some((err) => err !== "")}
          className="px-6 py-2"
        >
          {buttonLoading
            ? "Saving..."
            : isEdit
            ? "Update User"
            : "Create User"}
        </Button>
      </div>
    </div>
  )
}

export default UserForm
