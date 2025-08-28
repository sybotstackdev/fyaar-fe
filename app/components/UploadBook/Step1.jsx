'use client';
import React from 'react';
import { Controller } from 'react-hook-form';
import Select from '../ui/Select';
import MultiSelect from '../ui/MultiSelect';

const Step1 = ({ form, optionsData, isLoading }) => {
    const { control, watch, formState: { errors } } = form;

    const selectedGenre = watch('genre');

    if (isLoading) {
        return <p>Loading options...</p>;
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Controller name="genre" id="genre" control={control} render={({ field }) => (
                <Select
                    label="Genre"
                    options={optionsData.genres}
                    error={errors.genre?.message}
                    {...field}
                />
            )}
            />
            <Controller name="plot" id="plot" control={control} render={({ field }) => (
                <Select
                    label="Plot"
                    options={optionsData.plots}
                    error={errors.plot?.message}
                    disabled={!selectedGenre}
                    {...field}
                />
            )}
            />
            <Controller name="narrative" id="narrative" control={control} render={({ field }) => (
                <Select
                    label="Narrative"
                    options={optionsData.narratives}
                    error={errors.narrative?.message}
                    {...field}
                />
            )}
            />
            <Controller name="author" id="author" control={control} render={({ field }) => (
                <Select
                    label="Author"
                    options={optionsData.authors}
                    error={errors.author?.message}
                    required
                    {...field}
                />
            )}
            />
            <Controller name="location" id="location" control={control} render={({ field }) => (
                <Select
                    label="Location"
                    options={optionsData.locations}
                    error={errors.location?.message}
                    {...field}
                />
            )}
            />
            <Controller name="spiceLevel" id="spiceLevel" control={control} render={({ field }) => (
                <Select
                    label="Spice Level"
                    options={optionsData.spiceLevels}
                    error={errors.spiceLevel?.message}
                    {...field}
                />
            )}
            />
            <Controller name="ending" id="ending" control={control} render={({ field }) => (
                <Select
                    label="Ending"
                    options={optionsData.endings}
                    error={errors.ending?.message}
                    {...field}
                />
            )}
            />

            <Controller
                name="tags"
                id="tags"
                control={control}
                render={({ field }) => (
                    <MultiSelect
                        label="Tags"
                        options={optionsData.tags}
                        value={optionsData.tags.filter(o => field.value?.includes(o.value))}
                        onChange={selectedOptions => field.onChange(selectedOptions.map(option => option.value))}
                        error={errors.tags?.message}
                        required
                        {...field}
                    />
                )}
            />
        </div>
    );
};

export default Step1;
