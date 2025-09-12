"use client"
import React, { useEffect, useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useParams, useRouter } from "next/navigation"

import { useGenresApi } from "@/app/hooks/apiServiceHooks/useGenresApi"
import { useTagsApi } from "@/app/hooks/apiServiceHooks/useTagsApi"
import { useBooksApi } from "@/app/hooks/apiServiceHooks/useBooksApi"
import { useCategoryApi } from "@/app/hooks/apiServiceHooks/useCategoryApi"

import Input from "@/app/components/ui/Input"
import Button from "@/app/components/ui/Button"
import Select from "@/app/components/ui/Select"
import MultiSelect from "@/app/components/ui/MultiSelect"
import SelectableBookList from "@/app/components/Category/SelectableBookList"
import Toast from "@/app/components/ui/Toast"
import Loader from "@/app/components/Common/Loader"
import TopHeadingComp from "@/app/components/Common/TopHeadingComp"

const categorySchema = z.object({
    name: z.string().min(2, { message: "Category name must be at least 2 characters." }),
    order: z.number().min(0).optional(),
    type: z.enum(["manual", "auto"]),
    isActive: z.boolean(),
    genres: z.array(z.string()).min(1, { message: "At least one genre must be selected." }),
    tags: z.array(z.string()).min(1, { message: "At least one tag must be selected." }),
    books: z.array(z.string()).min(1, { message: "At least one book must be selected." }),
})

const EditCategory = () => {
    const params = useParams()
    const router = useRouter()

    const [toast, setToast] = useState(null)
    const [genreOptions, setGenreOptions] = useState([])
    const [tagOptions, setTagOptions] = useState([])
    const [availableBooks, setAvailableBooks] = useState([])
    const [loading, setLoading] = useState(true)
    const [category, setCategory] = useState(null)

    // API hooks
    const { getAllGenres } = useGenresApi()
    const { getAllTags } = useTagsApi()
    const { getAllBooks, loading: booksLoading } = useBooksApi()
    const { getSingleCategory, updateCategory, buttonLoading } = useCategoryApi()

    const {
        control,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: { errors, isValid }
    } = useForm({
        resolver: zodResolver(categorySchema),
        mode: "onChange",
        defaultValues: {
            name: "",
            order: 0,
            type: "manual",
            isActive: false,
            genres: [],
            tags: [],
            books: [],
        }
    })

    // Fetch category + options
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [categoryRes, genresRes, tagsRes] = await Promise.all([
                    getSingleCategory(params.id),
                    getAllGenres({ limit: 100, isActive: true }),
                    getAllTags({ limit: 100, isActive: true })
                ])

                if (categoryRes.success) {
                    const c = categoryRes.data
                    setCategory(c)
                    setAvailableBooks(c.books)
                    // reset form with API data
                    reset({
                        name: c.name || "",
                        order: c.order || 0,
                        type: c.type || "manual",
                        isActive: c.isActive || false,
                        genres: c.genres?.map(g => g._id) || [],
                        tags: c.tags?.map(t => t._id) || [],
                        books: c.books?.map(b => b.book._id) || [],
                    })
                }

                if (genresRes.success) {
                    setGenreOptions(genresRes.data.results.map(g => ({ value: g._id, label: g.title })))
                }
                if (tagsRes.success) {
                    setTagOptions(tagsRes.data.results.map(t => ({ value: t._id, label: t.name })))
                }
            } catch (err) {
                setToast({ message: "Failed to load data", type: "error" })
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [params.id, getSingleCategory, getAllGenres, getAllTags, reset])

    // fetch books when genres/tags change
    const selectedGenres = watch("genres")
    const selectedTags = watch("tags")
    useEffect(() => {
        const fetchBooks = async () => {
            if (selectedGenres.length > 0 && selectedTags.length > 0) {
                const params = {
                    genres: selectedGenres.join(","),
                    tags: selectedTags.join(","),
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
        console.log(data)
        const response = await updateCategory(params.id, data)
        if (response.success) {
            setToast({ message: "Category updated successfully!", type: "success" })
            router.push(`/dashboard/category/view/${params.id}`) // redirect after save
        } else {
            setToast({ message: response.message || "Failed to update category.", type: "error" })
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Loader />
            </div>
        )
    }

    if (!category) {
        return <p className="text-center text-gray-500 mt-10">Category not found</p>
    }

    return (
        <div className="bg-white w-full mx-auto p-6 grid gap-10">

            <TopHeadingComp
                title={'Edit Category'}
                description={'Edit category information'}
            />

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
