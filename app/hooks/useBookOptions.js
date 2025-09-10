'use client';
import { useState, useCallback } from 'react';
import { useGenresApi } from '@/app/hooks/apiServiceHooks/useGenresApi';
import { useNarrativesApi } from '@/app/hooks/apiServiceHooks/useNarrativesApi';
import { useAuthorsApi } from '@/app/hooks/apiServiceHooks/useAuthorsApi';
import useLocationsApi from '@/app/hooks/apiServiceHooks/useLocationsApi';
import { useSpicemoodApi } from '@/app/hooks/apiServiceHooks/useSpicemoodApi';
import { useEndingApi } from '@/app/hooks/apiServiceHooks/useEndingApi';
import { useTagsApi } from '@/app/hooks/apiServiceHooks/useTagsApi';

export const useBookOptions = () => {
    const [optionsData, setOptionsData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const { getAllAuthors } = useAuthorsApi();
    const { getAllGenres } = useGenresApi();
    const { getAllLocations } = useLocationsApi();
    const { getAllEndings } = useEndingApi();
    const { getAllNarratives } = useNarrativesApi();
    const { getAllSpicemoods } = useSpicemoodApi();
    const { getAllTags } = useTagsApi();

    const fetchOptions = useCallback(async (sortOptions = {}) => {
        console.log(optionsData)
        setIsLoading(true);
        setError(null);
        try {
            const params = { limit: 100, isActive: true , genre : optionsData?.genres };
            if (sortOptions.sort) {
                params.sort = sortOptions.sort;
            }
            if (sortOptions.order) {
                params.order = sortOptions.order;
            }
            const results = await Promise.allSettled([
                getAllAuthors(params),
                getAllGenres(params),
                getAllLocations(params),
                getAllEndings(params),
                getAllNarratives(params),
                getAllSpicemoods(params),
                getAllTags(params),
            ]);

            if (results.some(res => res.status === 'rejected' || (res.status === 'fulfilled' && !res.value.success))) {
                console.error("Failed to fetch one or more options:", results);
                throw new Error('Failed to load all required data for editing. Please try again.');
            }

            const data = {
                authors: results[0].value.data.results || [],
                genres: results[1].value.data.results || [],
                locations: results[2].value.data.results || [],
                endings: results[3].value.data.results || [],
                narratives: results[4].value.data.results || [],
                spiceLevels: results[5].value.data.results || [],
                tags: results[6].value.data.results || [],
            };
            setOptionsData(data);

        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    }, [getAllAuthors, getAllGenres, getAllLocations, getAllEndings, getAllNarratives, getAllSpicemoods, getAllTags]);

    return { optionsData, isLoading, error, fetchOptions };
};
