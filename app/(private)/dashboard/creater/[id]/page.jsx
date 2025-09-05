"use client"

import { useParams } from "next/navigation"
import { useMemo } from "react"

const data = [
  {
    id: 1,
    fullName: "Vivek SIngh",
    penName: "43trerweretgerw",
    email: "sandewreeweep@gmail.com",
    phone: "8628045992",
    ageGroup: "35–44",
    languages: ["English", "Hinglish"],
    socialLinks: ["fdfbdf", "sfdgfb"],
    experienceLevel: "New (0–1 yr)",
    publishedBefore: "Yes (self-published)",
    sharedWork: ["Wattpad", "Instagram/Threads", "Other"],
    sharedWorkOther: "adsfdgfbdrgf",
    wordCounts: ["Micro (<800)", "Standard (1,500–3,000)", "Flexible"],
    contentTypes: [
      "Novellas / Serialized Fiction",
      "Poetry",
      "Articles / Essays / Personal Narratives",
      "Chat/DM-style Fiction",
    ],
    contentTypesOther: "",
    genres: ["Romance", "Non-fiction / Real-life Inspired", "Other"],
    genresOther: "3245regffgr",
    readyContent: "4–10 pieces",
    monthlyOutput: "1–2",
    writingSample: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rerum tempora vero, atque tenetur nihil error aspernatur quam, impedit at veritatis eum harum, magnam minima temporibus soluta illo minus velit! Enim eligendi mollitia aliquam voluptates reiciendis id aperiam quasi animi nihil voluptate! Esse totam fugit adipisci odio suscipit quibusdam impedit nam.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rerum tempora vero, atque tenetur nihil error aspernatur quam, impedit at veritatis eum harum, magnam minima temporibus soluta illo minus velit! Enim eligendi mollitia aliquam voluptates reiciendis id aperiam quasi animi nihil voluptate! Esse totam fugit adipisci odio suscipit quibusdam impedit nam.",
    writingSampleFile: "",
    motivation: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rerum tempora vero, atque tenetur nihil error aspernatur quam, impedit at veritatis eum harum, magnam minima temporibus soluta illo minus velit! Enim eligendi mollitia aliquam voluptates reiciendis id aperiam quasi animi nihil voluptate! Esse totam fugit adipisci odio suscipit quibusdam impedit nam.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rerum tempora vero, atque tenetur nihil error aspernatur quam, impedit at veritatis eum harum, magnam minima temporibus soluta illo minus velit! Enim eligendi mollitia aliquam voluptates reiciendis id aperiam quasi animi nihil voluptate! Esse totam fugit adipisci odio suscipit quibusdam impedit nam.",
    originalContent: true,
    agreeToReview: true,
    registrationStatus: "pending",
    createdAt: { $date: "2025-09-05T17:57:49.070Z" },
    updatedAt: { $date: "2025-09-05T17:57:49.070Z" },
    __v: 0,
  },
]

// 🔑 Utility: format field names nicely
const formatLabel = (key) => {
  return key
    .replace(/([A-Z])/g, " $1") // split camelCase
    .replace(/_/g, " ") // underscores to spaces
    .replace(/\$/g, "") // remove $
    .trim()
    .replace(/^\w/, (c) => c.toUpperCase()) // capitalize first letter
}

const SingleCreator = () => {
  const { id } = useParams()
  const creator = useMemo(() => data.find((item) => item.id == id), [id])

  if (!creator) {
    return <p className="text-center text-gray-500">Creator not found</p>
  }

  return (
    <div className="p-6">
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">{creator.fullName}</h2>
          <span
            className={`px-3 py-1 rounded-full text-sm ${
              creator.registrationStatus === "active"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {creator.registrationStatus}
          </span>
        </div>

        {/* 🔹 Two-column grid for most fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {Object.entries(creator)
            .filter(
              ([key]) =>
                !["_id", "__v", "id", "writingSample", "motivation"].includes(key)
            )
            .map(([key, value]) => (
              <div key={key} className="break-words">
                <h3 className="font-semibold text-gray-700">{formatLabel(key)}</h3>
                <p className="text-gray-600">
                  {Array.isArray(value)
                    ? value.join(", ")
                    : typeof value === "boolean"
                    ? value
                      ? "✅ Yes"
                      : "❌ No"
                    : typeof value === "object" && value?.$date
                    ? new Date(value.$date).toLocaleString()
                    : value?.toString()}
                </p>
              </div>
            ))}
        </div>

        {/* 🔹 Full-width sections for paragraphs */}
        {creator.writingSample && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Writing Sample
            </h3>
            <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg">
              {creator.writingSample}
            </p>
          </div>
        )}

        {creator.motivation && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Motivation
            </h3>
            <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg">
              {creator.motivation}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default SingleCreator
