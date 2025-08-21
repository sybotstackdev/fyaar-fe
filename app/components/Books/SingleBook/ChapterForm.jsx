import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { chapterSchema } from '@/app/lib/validators/chapterValidator';
import { useBookChaptersApi } from '@/app/hooks/apiServiceHooks/useBookChaptersApi';
import Input from '../../ui/Input';
import TextArea from '../../ui/TextArea';
import Button from '../../ui/Button';

const ChapterForm = ({ bookId, chapterData, isEdit = false, onSuccess, showToast, setShowModal }) => {
    const { createChapter, updateChapter, buttonLoading } = useBookChaptersApi();

    const { control, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(chapterSchema),
        defaultValues: {
            title: chapterData?.title || '',
            content: chapterData?.content || ''
        },
        mode: 'onBlur'
    });

    const onSubmit = async (data) => {
        const payload = isEdit ? data : {
            ...data,
            book: bookId,
            status: 'published'
        };

        try {
            let response;
            if (isEdit) {
                response = await updateChapter(chapterData._id, payload);
            } else {
                response = await createChapter(payload);
            }

            if (response.success) {
                showToast(`Chapter ${isEdit ? 'updated' : 'created'} successfully!`, 'success');
                onSuccess(response.data);
                setShowModal(false);
            } else {
                showToast(response.message || 'An error occurred.', 'error');
            }
        } catch (error) {
            showToast(error.message || 'An unexpected error occurred.', 'error');
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 p-1" noValidate>
            <Controller
                name="title"
                control={control}
                render={({ field }) => (
                    <Input
                        label="Chapter Title"
                        placeholder="e.g., The Beginning"
                        required
                        error={errors.title?.message}
                        {...field}
                    />
                )}
            />
            <Controller
                name="content"
                control={control}
                render={({ field }) => (
                    <TextArea
                        label="Content"
                        placeholder="Start writing the chapter content here..."
                        required
                        error={errors.content?.message}
                        rows={10}
                        {...field}
                    />
                )}
            />
            <div className="flex justify-end pt-4 space-x-3">
                <Button type="button" variant="outline" onClick={() => setShowModal(false)}>
                    Cancel
                </Button>
                <Button type="submit" variant="primary" disabled={buttonLoading}>
                    {buttonLoading ? 'Saving...' : (isEdit ? 'Update Chapter' : 'Create Chapter')}
                </Button>
            </div>
        </form>
    );
};

export default ChapterForm;