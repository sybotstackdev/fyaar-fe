"use client"
import React, { useEffect, useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useGenresApi } from "@/app/hooks/apiServiceHooks/useGenresApi"
import { useTagsApi } from "@/app/hooks/apiServiceHooks/useTagsApi"
import { useBooksApi } from "@/app/hooks/apiServiceHooks/useBooksApi"
import { useCategoryApi } from "@/app/hooks/apiServiceHooks/useCategoryApi"

import Input from "../../ui/Input"
import Button from "../../ui/Button"
import Select from "../../ui/Select"
import MultiSelect from "../../ui/MultiSelect"
import SelectableBookList from "../../Category/SelectableBookList"
import Toast from "../../ui/Toast"

const categorySchema = z.object({
  name: z.string().min(2, { message: "Category name must be at least 2 characters." }),
  order: z.number().min(0).optional(),
  type: z.enum(["manual", "auto"]),
  isActive: z.boolean(),
  genres: z.array(z.string()).min(1, { message: "At least one genre must be selected." }),
  tags: z.array(z.string()).min(1, { message: "At least one tag must be selected." }),
  books: z.array(z.string()).min(1, { message: "At least one book must be selected." }),
})

const EditCategory = ({ category, onSuccess }) => {
  const [toast, setToast] = useState(null)
  const [genreOptions, setGenreOptions] = useState([])
  const [tagOptions, setTagOptions] = useState([])
  const [availableBooks, setAvailableBooks] = useState([])

  // API hooks
  const { getAllGenres } = useGenresApi()
  const { getAllTags } = useTagsApi()
  const { getAllBooks, loading: booksLoading } = useBooksApi()
  const { updateCategory, buttonLoading } = useCategoryApi()

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid }
  } = useForm({
    resolver: zodResolver(categorySchema),
    mode: "onChange",
    defaultValues: {
      name: category?.name || "",
      order: category?.order || 0,
      type: category?.type || "manual",
      isActive: category?.isActive || false,
      genres: category?.genres?.map(g => g._id) || [],
      tags: category?.tags?.map(t => t._id) || [],
      books: category?.books?.map(b => b.book._id) || [],
    }
  })

  // load options
  useEffect(() => {
    const fetchInitialData = async () => {
      const params = { limit: 100, isActive: true }
      const [genresResponse, tagsResponse] = await Promise.all([
        getAllGenres(params),
        getAllTags(params)
      ])
      if (genresResponse.success) {
        setGenreOptions(genresResponse.data.results.map(g => ({ value: g._id, label: g.title })))
      }
      if (tagsResponse.success) {
        setTagOptions(tagsResponse.data.results.map(t => ({ value: t._id, label: t.name })))
      }
    }
    fetchInitialData()
  }, [getAllGenres, getAllTags])

  // fetch books again when genres/tags change
  const selectedGenres = watch("genres")
  const selectedTags = watch("tags")
  useEffect(() => {
    const fetchBooks = async () => {
      if (selectedGenres.length > 0 && selectedTags.length > 0) {
        const params = {
          genres: selectedGenres.join(","),
          tags: selectedTags.join(","),
          limit: 100,
          status: "published"
        }
        const response = await getAllBooks(params)
        if (response.success) {
          setAvailableBooks(response.data.results)
        }
      } else {
        setAvailableBooks([])
      }
    }
    fetchBooks()
  }, [selectedGenres, selectedTags, getAllBooks])

  const onSubmit = async (data) => {
    const response = await updateCategory(category._id, data)
    if (response.success) {
      setToast({ message: "Category updated successfully!", type: "success" })
      onSuccess?.() // refresh list
    } else {
      setToast({ message: response.message || "Failed to update category.", type: "error" })
    }
  }

  return (
    <div className="bg-white w-full max-w-4xl mx-auto">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Edit Category</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Category Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category Name</label>
          <Controller
            name="name"
            control={control}
            render={({ field }) => <Input {...field} placeholder="Enter category name" />}
          />
          {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
        </div>


        {/* Active */}
        <div>
          <Controller
            name="isActive"
            control={control}
            render={({ field }) => (
              <Select
                label="Active"
                value={field.value ? "true" : "false"}
                onChange={val => field.onChange(val === "true")}
                options={[
                  { label: "Active", value: "true" },
                  { label: "Inactive", value: "false" }
                ]}
              />
            )}
          />
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
          <Controller
            name="tags"
            control={control}
            render={({ field }) => (
              <MultiSelect
                options={tagOptions}
                value={field.value}
                onChange={field.onChange}
                placeholder="Select at least one tag"
              />
            )}
          />
          {errors.tags && <p className="text-xs text-red-600 mt-1">{errors.tags.message}</p>}
        </div>

        {/* Genres */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Genres</label>
          <Controller
            name="genres"
            control={control}
            render={({ field }) => (
              <MultiSelect
                options={genreOptions}
                value={field.value}
                onChange={field.onChange}
                placeholder="Select at least one genre"
              />
            )}
          />
          {errors.genres && <p className="text-xs text-red-600 mt-1">{errors.genres.message}</p>}
        </div>

        {/* Books */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Books</label>
          <SelectableBookList
            books={availableBooks}
            loading={booksLoading}
            selectedBookIds={watch("books")}
            onSelectionChange={(bookIds) => setValue("books", bookIds, { shouldValidate: true })}
          />
          {errors.books && <p className="text-xs text-red-600 mt-2">{errors.books.message}</p>}
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button type="submit" disabled={!isValid}>
            {buttonLoading ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}

export default EditCategory
