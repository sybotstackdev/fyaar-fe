"use client"

import Loader from "@/app/components/Common/Loader"
import QuickAction from "@/app/components/Common/QuickAction"
import TopHeadingComp from "@/app/components/Common/TopHeadingComp"
import GenreVariantForm from "@/app/components/Genres/GenreVariantForm"
import SideModal from "@/app/components/ui/SideModal"
import { useGenresApi } from "@/app/hooks/apiServiceHooks/useGenresApi"
import { ArrowLeft, BookOpen, Edit, Tag } from "lucide-react"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

const SingleVariant = () => {
  const { id } = useParams()
  const { GetGenreVariantById, loading } = useGenresApi()

  const [variant, setVariant] = useState(null)

  // Modal state
  const [showModal, setShowModal] = useState(false)
  const [isEdit, setIsEdit] = useState(true)

  const fetchVariant = async () => {
    try {
      const res = await GetGenreVariantById(id)
      setVariant(res.data)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchVariant()
  }, [])

  // 🔄 Handle form success (refresh data & close modal)
  const handleFormSuccess = (updatedVariant) => {
    setVariant(updatedVariant)
    setShowModal(false)
  }

  if (loading || !variant) return <Loader />

  return (
    <div className="grid gap-6">
      {/* Page Heading */}
      <TopHeadingComp
        title={`${variant.name} Variant`}
        description={`View and manage variant information`}
      />

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT CONTENT */}
        <div className="lg:col-span-2 space-y-6">
          {/* Variant Header */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">{variant.name}</h2>
            </div>

            {/* Genre Info */}
            {variant.relation && (
              <div className="flex items-center text-sm text-gray-600 mb-4">
                <Tag className="w-4 h-4 mr-2 text-indigo-500" />
                Variant for :{" "}
                <span className="font-medium text-gray-900 ml-1">{variant.relation}</span>
              </div>
            )}

            {/* Description */}
            <div>
              <h3 className="text-md font-medium text-gray-900 mb-2 flex items-center">
                <BookOpen className="w-5 h-5 mr-2 text-gray-400" />
                Description
              </h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-sm">
                  {variant.description || "No description provided."}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div>
            <QuickAction
              backUrl="/dashboard/settings/variants"
              backText="Back to List"
              buttonText="Edit Variant"
              buttonIcon={<Edit className="w-4 h-4 mr-2" />}
              backIcon={<ArrowLeft className="w-4 h-4 mr-2" />}
              handleEdit={() => {
                setShowModal(true)
              }}
            />
          </div>
        </div>
      </div>

      {/* ✅ Side Modal */}
      {showModal && (
        <SideModal setShow={setShowModal} title={isEdit ? "Edit Variant" : "Add Variant"}>
          <GenreVariantForm
            variantData={variant}
            isEdit={isEdit}
            onSuccess={handleFormSuccess}
            setShowModal={setShowModal}
            showToast={(msg, type) => console.log(type, msg)} // you can replace with your toast
          />
        </SideModal>
      )}
    </div>
  )
}

export default SingleVariant
