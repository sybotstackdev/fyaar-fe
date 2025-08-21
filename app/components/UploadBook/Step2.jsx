'use client';
import React from 'react';
import { Controller, useFieldArray } from 'react-hook-form';
import Input from '../ui/Input';
import TextArea from '../ui/TextArea';
import FileInput from '../ui/FileUpload';
import Button from '../ui/Button';
import { Plus, Trash2 } from 'lucide-react';

const Step2 = ({ form }) => {
    const { control, formState: { errors } } = form;

    const { fields, append, remove } = useFieldArray({
        control,
        name: "chapters"
    });

    return (
        <div className="space-y-6">
            <Controller
                name="title"
                id="title"
                control={control}
                render={({ field }) => (
                    <Input
                        label="Book Title"
                        placeholder="e.g., The Midnight Garden"
                        required
                        error={errors.title?.message}
                        {...field}
                    />
                )}
            />

            <Controller
                name="description"
                id="description"
                control={control}
                render={({ field }) => (
                    <TextArea
                        label="Book Description"
                        placeholder="A short summary of the book..."
                        required
                        error={errors.description?.message}
                        {...field}
                    />
                )}
            />

            <Controller
                name="bookCover"
                id="bookCover"
                control={control}
                render={({ field: { onChange, value, ...rest } }) => (
                    <FileInput
                        label="Book Cover"
                        required
                        error={errors.bookCover?.message}
                        onFileChange={(file) => onChange(file ? [file] : [])}
                        {...rest}
                    />
                )}
            />

            <div>
                <h3 className="text-lg text-gray-700 font-medium mb-2">Chapters</h3>
                {fields.map((item, index) => (
                    <div key={item.id} className="flex items-start gap-4 p-4 mb-4 border rounded-lg">
                        <div className="flex-grow space-y-4">
                            <Controller
                                name={`chapters.${index}.title`}
                                id={`chapters.${index}.title`}
                                control={control}
                                render={({ field }) => (
                                    <Input
                                        placeholder={`Chapter ${index + 1} Title`}
                                        required
                                        error={errors.chapters?.[index]?.title?.message}
                                        {...field}
                                    />
                                )}
                            />
                            <Controller
                                name={`chapters.${index}.content`}
                                id={`chapters.${index}.content`}
                                control={control}
                                render={({ field }) => (
                                    <TextArea
                                        placeholder="Chapter content..."
                                        rows={12}
                                        required
                                        error={errors.chapters?.[index]?.content?.message}
                                        {...field}
                                    />
                                )}
                            />
                        </div>
                        {fields.length > 1 && (
                            <Button
                                type="button"
                                variant="destructive"
                                size="icon"
                                onClick={() => remove(index)}
                                className="mt-2"
                            >
                                <Trash2 className="mt-[2px] h-4 w-4 text-red-600" />
                            </Button>
                        )}
                    </div>
                ))}
                {errors.chapters?.root && <p className="text-sm text-red-600 mt-1">{errors.chapters.root.message}</p>}
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => append({ title: '', content: '' })}
                    className="mt-2 flex items-center ml-auto"
                >
                    <Plus className="mr-1 h-4 w-4" />Add
                </Button>
            </div>
        </div>
    );
};

export default Step2;
