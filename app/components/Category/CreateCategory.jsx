"use client"
import React, { useEffect, useState, useMemo } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Check, Plus } from 'lucide-react'
import useDebounce from '@/app/hooks/useDebounce'
import { useGenresApi } from '@/app/hooks/apiServiceHooks/useGenresApi'
import { useTagsApi } from '@/app/hooks/apiServiceHooks/useTagsApi'
import { useBooksApi } from '@/app/hooks/apiServiceHooks/useBooksApi'
import { useCategoryApi } from '@/app/hooks/apiServiceHooks/useCategoryApi'

import Input from '@/app/components/ui/Input'
import MultiSelect from '@/app/components/ui/MultiSelect'
import Button from '@/app/components/ui/Button'
import Toast from '@/app/components/ui/Toast'
import SelectableBookList from '@/app/components/Category/SelectableBookList'

const categorySchema = z.object({
    name: z.string().min(2, { message: 'Category name must be at least 2 characters.' }),
    genres: z.array(z.string()).min(1, { message: 'At least one genre must be selected.' }),
    tags: z.array(z.string()).min(1, { message: 'At least one tag must be selected.' }),
    books: z.array(z.string()).min(1, { message: 'At least one book must be selected.' }),
});

const CreateCategory = () => {
    const router = useRouter();
    const [toast, setToast] = useState(null);

    const [genreOptions, setGenreOptions] = useState([]);
    const [tagOptions, setTagOptions] = useState([]);
    const [availableBooks, setAvailableBooks] = useState([]);

    // API hooks
    const { getAllGenres } = useGenresApi();
    const { getAllTags } = useTagsApi();
    const { getAllBooks, loading: booksLoading } = useBooksApi();
    const { createCategory, buttonLoading } = useCategoryApi();

    const {
        control,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors, isValid }
    } = useForm({
        resolver: zodResolver(categorySchema),
        mode: 'onChange',
        defaultValues: {
            name: '',
            genres: [],
            tags: [],
            books: [],
        },
    });

    const selectedGenres = watch('genres');
    const selectedTags = watch('tags');

    const debouncedGenres = useDebounce(selectedGenres, 500);
    const debouncedTags = useDebounce(selectedTags, 500);

    useEffect(() => {
        const fetchInitialData = async () => {
            const params = { limit: 100, isActive: true }
            const [genresResponse, tagsResponse] = await Promise.all([
                getAllGenres(params),
                getAllTags(params)
            ]);
            if (genresResponse.success) {
                setGenreOptions(genresResponse.data.results.map(g => ({ value: g._id, label: g.title })));
            }
            if (tagsResponse.success) {
                setTagOptions(tagsResponse.data.results.map(t => ({ value: t._id, label: t.name })));
            }
        };
        fetchInitialData();
    }, [getAllGenres, getAllTags]);

    const bookFetchParams = useMemo(() => ({
        genres: debouncedGenres.join(','),
        tags: debouncedTags.join(','),
        limit: 100,
        status: 'published'
    }), [debouncedGenres, debouncedTags]);

    useEffect(() => {
        const fetchBooks = async () => {
            if (debouncedGenres.length > 0 && debouncedTags.length > 0) {
                const response = await getAllBooks(bookFetchParams);
                if (response.success) {
                    setAvailableBooks(response.data.results);
                }
            } else {
                setAvailableBooks([]);
            }
        };
        fetchBooks();
    }, [bookFetchParams, getAllBooks, debouncedGenres, debouncedTags]);

    const onSubmit = async (data) => {
        const response = await createCategory(data);
        if (response.success) {
            setToast({ message: 'Category created successfully!', type: 'success' });
            reset();
        } else {
            setToast({ message: response.message || 'Failed to create category.', type: 'error' });
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <Link href="/dashboard/category/view" className="inline-flex items-center text-xs font-medium text-gray-600 hover:text-indigo-600 mb-2">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Categories
                    </Link>
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Create New Category</h1>
                </div>
                <div className="flex items-center gap-2">
                    <Button type="submit" disabled={!isValid || buttonLoading}>
                        {buttonLoading ? 'Creating...' : 'Create Category'}
                    </Button>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Category Name</label>
                        <Controller
                            name="name"
                            control={control}
                            render={({ field }) => <Input {...field} id="name" placeholder="e.g., Trending Now" />}
                        />
                        {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
                    </div>
                    <div></div>
                    <div>
                        <label htmlFor="genres" className="block text-sm font-medium text-gray-700 mb-1">Select Genres</label>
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
                    <div>
                        <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-1">Select Tags</label>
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
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <SelectableBookList
                    books={availableBooks}
                    loading={booksLoading}
                    selectedBookIds={watch('books')}
                    onSelectionChange={(bookIds) => setValue('books', bookIds, { shouldValidate: true })}
                />
                {errors.books && <p className="text-xs text-red-600 mt-2 text-center">{errors.books.message}</p>}
            </div>

            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        </form>
    );
};

export default CreateCategory; 