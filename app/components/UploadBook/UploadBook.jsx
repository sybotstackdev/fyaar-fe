'use client';
import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { bookSchema } from '@/app/lib/validators/bookValidator';
import Step1 from '@/app/components/UploadBook/Step1';
import Step2 from '@/app/components/UploadBook/Step2';
import { useBooksApi } from '@/app/hooks/apiServiceHooks/useBooksApi';
import { useGenresApi } from '@/app/hooks/apiServiceHooks/useGenresApi';
import { usePlotApi } from '@/app/hooks/apiServiceHooks/usePlotApi';
import { useNarrativesApi } from '@/app/hooks/apiServiceHooks/useNarrativesApi';
import { useAuthorsApi } from '@/app/hooks/apiServiceHooks/useAuthorsApi';
import useLocationsApi from '@/app/hooks/apiServiceHooks/useLocationsApi';
import { useSpicemoodApi } from '@/app/hooks/apiServiceHooks/useSpicemoodApi';
import { useEndingApi } from '@/app/hooks/apiServiceHooks/useEndingApi';
import { useTagsApi } from '@/app/hooks/apiServiceHooks/useTagsApi';
import Toast from '@/app/components/ui/Toast';

const UploadBook = () => {
    const [step, setStep] = useState(1);
    const [toast, setToast] = useState(null);
    const { createBook, uploadCover, buttonLoading } = useBooksApi();
    const [optionsData, setOptionsData] = useState({
        genres: [],
        plots: [],
        narratives: [],
        authors: [],
        locations: [],
        spiceLevels: [],
        endings: [],
        tags: []
    });
    const [isLoadingOptions, setIsLoadingOptions] = useState(true);

    const { getAllGenres } = useGenresApi();
    const { getAllPlots } = usePlotApi();
    const { getAllNarratives } = useNarrativesApi();
    const { getAllAuthors } = useAuthorsApi();
    const { getAllLocations } = useLocationsApi();
    const { getAllSpicemoods } = useSpicemoodApi();
    const { getAllEndings } = useEndingApi();
    const { getAllTags } = useTagsApi();

    const form = useForm({
        resolver: zodResolver(bookSchema),
        defaultValues: {
            genre: '',
            plot: '',
            narrative: '',
            author: '',
            location: '',
            spiceMood: '',
            ending: '',
            tags: [],
            title: '',
            description: '',
            bookCover: null,
            chapters: [{ title: '', content: '' }]
        },
        mode: 'onChange'
    });

    const { handleSubmit, trigger, watch, setValue, clearErrors } = form;

    const selectedGenre = watch('genre');

    useEffect(() => {
        const fetchInitialData = async () => {
            setIsLoadingOptions(true);
            try {
                const queryParams = { limit: 50, isActive: true };
                const results = await Promise.allSettled([
                    getAllGenres(queryParams),
                    getAllNarratives(queryParams),
                    getAllAuthors(queryParams),
                    getAllLocations(queryParams),
                    getAllSpicemoods(queryParams),
                    getAllEndings(queryParams),
                    getAllTags(queryParams)
                ]);

                setOptionsData(prev => ({
                    ...prev,
                    genres: results[0].status === 'fulfilled' ? results[0].value.data.results?.map(g => ({ value: g._id, label: g.title })) || [] : [],
                    narratives: results[1].status === 'fulfilled' ? results[1].value.data.results?.map(n => ({ value: n._id, label: n.optionLabel })) || [] : [],
                    authors: results[2].status === 'fulfilled' ? results[2].value.data.results?.map(a => ({ value: a._id, label: a.authorName })) || [] : [],
                    locations: results[3].status === 'fulfilled' ? results[3].value.data.results?.map(l => ({ value: l._id, label: l.name })) || [] : [],
                    spiceLevels: results[4].status === 'fulfilled' ? results[4].value.data.results?.map(s => ({ value: s._id, label: s.comboName })) || [] : [],
                    endings: results[5].status === 'fulfilled' ? results[5].value.data.results?.map(e => ({ value: e._id, label: e.optionLabel })) || [] : [],
                    tags: results[6].status === 'fulfilled' ? results[6].value.data.results?.map(t => ({ value: t._id, label: t.name })) || [] : [],
                }));

            } catch (error) {
                console.error("Failed to fetch form options:", error);
                setToast({ message: "Could not load all form options. Please try refreshing.", type: "error" });
            } finally {
                setIsLoadingOptions(false);
            }
        };
        fetchInitialData();
    }, []);

    useEffect(() => {
        const fetchPlots = async () => {
            if (selectedGenre) {
                setValue('plot', '');
                try {
                    const plots = await getAllPlots({ genre: selectedGenre, limit: 50, isActive: true });
                    setOptionsData(prev => ({ ...prev, plots: plots.data.results?.map(p => ({ value: p._id, label: p.title })) || [] }));
                } catch (error) {
                    setToast({ message: "Could not load plots for the selected genre.", type: "error" });
                }
            } else {
                setOptionsData(prev => ({ ...prev, plots: [] }));
            }
        };
        if (selectedGenre) fetchPlots();
    }, [selectedGenre]);


    const handleNext = async (e) => {
        e.preventDefault();
        const step1Fields = ['genre', 'plot', 'narrative', 'author', 'location', 'spiceLevel', 'ending', 'tags'];
        const isValid = await trigger(step1Fields);
        if (isValid) {
            clearErrors(['title', 'description', 'bookCover', 'chapters']);
            setStep(2);
        }
    };

    const onSubmit = async (data) => {

        try {
            const coverUploadResponse = await uploadCover(data.bookCover[0]);
            if (!coverUploadResponse?.data?.url) {
                setToast({ message: 'Failed to upload book cover.', type: 'error' });
                return;
            }
            const finalPayload = {
                title: data.title,
                description: data.description,
                authors: [data.author],
                tags: data.tags,
                bookCover: coverUploadResponse.data.url,
                genres: data.genre ? [data.genre] : [],
                plots: data.plot ? [data.plot] : [],
                narrative: data.narrative ? [data.narrative] : [],
                endings: data.ending ? [data.ending] : [],
                spiceLevels: data.spiceLevel ? [data.spiceLevel] : [],
                locations: data.location ? [data.location] : [],
                // status: 'published',
                chapters: data.chapters.map(ch => ({
                    title: ch.title,
                    content: ch.content,
                    status: 'published'
                }))
            };

            const bookResponse = await createBook(finalPayload);
            console.log("bookResponse", bookResponse);
            if (bookResponse.success) {
                setToast({ message: 'Book uploaded successfully!', type: 'success' });
                form.reset();
                setStep(1);
            } else {
                setToast({ message: bookResponse.message || 'Failed to create book.', type: 'error' });
            }
        } catch (error) {
            setToast({ message: error.message || 'An unexpected error occurred.', type: 'error' });
        }
    };

    return (
        <div className='space-y-6'>
            <div className='mb-8'>
                <h1 className='text-3xl font-bold text-gray-900'>Upload New Book</h1>
            </div>
            <div className="bg-white p-4 md:p-8 rounded-lg shadow-md">
                {toast && (
                    <Toast
                        message={toast.message}
                        type={toast.type}
                        onClose={() => setToast(null)}
                    />
                )}
                <form noValidate onSubmit={handleSubmit(onSubmit)}>
                    {step === 1 && <Step1 form={form} optionsData={optionsData} isLoading={isLoadingOptions} />}
                    {step === 2 && <Step2 form={form} />}

                    <div className="mt-8 flex justify-between items-center pt-2">
                        {step === 2 && (
                            <button type="button" onClick={() => setStep(1)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                                Back
                            </button>
                        )}

                        <div className="ml-auto">
                            {step === 1 ? (
                                <button type="button" onClick={handleNext} className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                                    Next
                                </button>
                            ) : (
                                <button type="submit" disabled={buttonLoading} className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-400">
                                    {buttonLoading ? 'Uploading...' : 'Upload Book'}
                                </button>
                            )}
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UploadBook;