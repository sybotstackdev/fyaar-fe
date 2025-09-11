'use client';
import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { editBookSchema } from '@/app/lib/validators/bookValidator';
import { useBooksApi } from '@/app/hooks/apiServiceHooks/useBooksApi';
import { usePlotApi } from '@/app/hooks/apiServiceHooks/usePlotApi';
import Input from '../ui/Input';
import TextArea from '../ui/TextArea';
import Select from '../ui/Select';
import MultiSelect from '../ui/MultiSelect';
import Button from '../ui/Button';

const EditBook = ({ book, optionsData, isLoadingOptions, optionsError, onSuccess, setShowModal, showToast }) => {
    const { updateBook, buttonLoading } = useBooksApi();
    const { getAllPlots } = usePlotApi();
    const [plotOptions, setPlotOptions] = useState([]);
    const [isLoadingPlots, setIsLoadingPlots] = useState(false);

    console.log(book)
    const { control, handleSubmit, watch, setValue, getValues, formState: { errors } } = useForm({
        resolver: zodResolver(editBookSchema),
        defaultValues: {
            title: book.title || '',
            description: book.description || '',
            status: book.status || 'draft',
            author: book.authors?.[0]?._id || '',
            tags: book.tags?.map(t => t._id) || [],
            genre: book.genres?.[0]?._id || '',
            plot: book.plots?.[0]?._id || '',
            narrative: book.narrative?.[0]?._id || '',
            ending: book.endings?.[0]?._id || '',
            spiceLevel: book.spiceLevels?.[0]?._id || '',
            location: book.locations?.[0]?._id || '',
            readtime: book.readtime || 0
        },
        mode: 'onBlur',
    });

    const selectedGenre = watch('genre');

    useEffect(() => {
        const fetchPlots = async () => {
            if (!selectedGenre) {
                setPlotOptions([]);
                setValue('plot', '');
                return;
            }

            setIsLoadingPlots(true);
            try {
                const params = { genre: selectedGenre, limit: 100, isActive: true };
                const response = await getAllPlots(params);
                if (response.success) {
                    const availablePlots = response.data.results || [];
                    setPlotOptions(availablePlots);

                    const currentSelectedPlot = getValues('plot');
                    if (currentSelectedPlot && !availablePlots.some(p => p._id === currentSelectedPlot)) {
                        setValue('plot', '');
                    }
                } else {
                    showToast('Failed to load plots for selected genres.', 'error');
                    setPlotOptions([]);
                }
            } catch (error) {
                showToast('An error occurred while fetching plots.', 'error');
                setPlotOptions([]);
            } finally {
                setIsLoadingPlots(false);
            }
        };

        fetchPlots();
    }, [selectedGenre, getAllPlots, showToast, setValue, getValues]);


    const onSubmit = async (data) => {
        try {
            const payload = {
                title: data.title,
                description: data.description,
                status: data.status,
                tags: data.tags,
                authors: data.author ? [data.author] : [],
                genres: data.genre ? [data.genre] : [],
                plots: data.plot ? [data.plot] : [],
                narrative: data.narrative ? [data.narrative] : [],
                endings: data.ending ? [data.ending] : [],
                spiceLevels: data.spiceLevel ? [data.spiceLevel] : [],
                locations: data.location ? [data.location] : [],
                readtime: data.readtime
            };
            const response = await updateBook(book._id, payload);
            if (response.success) {
                showToast('Book updated successfully!', 'success');
                onSuccess(response.data);
            } else {
                showToast(response.message || 'Failed to update book.', 'error');
            }
        } catch (error) {
            showToast(error.message || 'An unexpected error occurred.', 'error');
        }
    };

    if (isLoadingOptions) {
        return (
            <div className="flex justify-center items-center p-8 min-h-[300px]">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    if (optionsError) {
        return <div className="text-red-600 p-4 bg-red-50 rounded-lg">{optionsError}</div>;
    }

    if (!optionsData) {
        return <div className="p-4">Click "Edit Book" to load form data.</div>;
    }

    const statusOptions = [
        { value: 'published', label: 'Published' },
        { value: 'unpublished', label: 'Unpublished' },
    ];

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 p-1" noValidate>
            <Controller name="title" control={control} render={({ field }) => (
                <Input label="Book Title" required error={errors.title?.message} {...field} />
            )} />
            <Controller name="description" control={control} render={({ field }) => (
                <TextArea label="Description" required rows={5} error={errors.description?.message} {...field} />
            )} />
            <Controller name="status" control={control} render={({ field }) => (
                <Select label="Status" required options={statusOptions} error={errors.status?.message} {...field} />
            )} />
            <Controller name="author" control={control} render={({ field }) => (
                <Select label="Author" required placeholder="Select an author..." options={optionsData.authors.map(a => ({ value: a._id, label: a.authorName }))} error={errors.author?.message} {...field} />
            )} />
            <Controller name="tags" control={control} render={({ field }) => (
                <MultiSelect label="Tags" required placeholder="Select tags..." options={optionsData.tags.map(t => ({ value: t._id, label: t.name }))} error={errors.tags?.message} {...field} />
            )} />
            <Controller name="genre" control={control} render={({ field }) => (
                <Select label="Genre" placeholder="Select a genre..." options={optionsData.genres.map(g => ({ value: g._id, label: g.title }))} error={errors.genre?.message} isClearable {...field} />
            )} />
            <Controller name="plot" control={control} render={({ field }) => (
                <Select label="Plot" placeholder="Select a plot..." options={plotOptions.map(p => ({ value: p._id, label: p.title }))} disabled={!selectedGenre || isLoadingPlots} loading={isLoadingPlots} error={errors.plot?.message} isClearable {...field} />
            )} />
            <Controller name="narrative" control={control} render={({ field }) => (
                <Select label="Narrative" placeholder="Select a narrative..." options={optionsData.narratives.map(n => ({ value: n._id, label: n.optionLabel }))} error={errors.narrative?.message} isClearable {...field} />
            )} />
            <Controller name="ending" control={control} render={({ field }) => (
                <Select label="Ending" placeholder="Select an ending..." options={optionsData.endings.map(e => ({ value: e._id, label: e.optionLabel }))} error={errors.ending?.message} isClearable {...field} />
            )} />
            <Controller name="spiceLevel" control={control} render={({ field }) => (
                <Select label="Spice Level" placeholder="Select a spice level..." options={optionsData.spiceLevels.map(s => ({ value: s._id, label: s.comboName }))} error={errors.spiceLevel?.message} isClearable {...field} />
            )} />
            <Controller name="location" control={control} render={({ field }) => (
                <Select label="Location" placeholder="Select a location..." options={optionsData.locations.map(l => ({ value: l._id, label: l.name }))} error={errors.location?.message} isClearable {...field} />
            )} />

            <Controller
                name="readtime"
                control={control}
                render={({ field }) => {
                    const options = Array.from({ length: 19 }, (_, i) => {
                        const value = i * 5
                        return { value, label: `${value} min` }
                    })

                    return (
                        <Select
                            label="Readtime"
                            placeholder="Select a Readtime for book..."
                            options={options}
                            error={errors.readtime?.message}
                            isClearable
                            value={field.value ?? ""} // "" clears safely
                            onChange={(e) => {
                                const val = e.target.value
                                field.onChange(val === "" ? undefined : Number(val))
                            }}
                        />
                    )
                }}
            />



            <div className="flex justify-end pt-4 mt-4 border-t border-gray-200 space-x-3">
                <Button type="button" variant="outline" onClick={() => setShowModal(false)}>
                    Cancel
                </Button>
                <Button type="submit" variant="primary" disabled={buttonLoading}>
                    {buttonLoading ? 'Saving...' : 'Update Book'}
                </Button>
            </div>
        </form>
    );
};

export default EditBook;
