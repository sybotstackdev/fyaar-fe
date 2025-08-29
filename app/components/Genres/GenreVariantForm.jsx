import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useGenresApi } from '@/app/hooks/apiServiceHooks/useGenresApi';
import Input from '@/app/components/ui/Input';
import Button from '@/app/components/ui/Button';
import Textarea from '@/app/components/ui/TextArea';

const variantSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  description: z.string().min(5, 'Description must be at least 5 characters'),
});

const GenreVariantForm = ({ genreId, isEdit, variantData, onSuccess, showToast, setShowModal }) => {
  const { createGenreVariant, updateGenreVariant, buttonLoading } = useGenresApi();
  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(variantSchema),
    defaultValues: {
      name: variantData?.name || '',
      description: variantData?.description || '',
    },
  });

  const onSubmit = async (data) => {
    const response = isEdit
      ? await updateGenreVariant(genreId, variantData._id, data)
      : await createGenreVariant(genreId, data);

    if (response.success) {
      showToast(`Variant ${isEdit ? 'updated' : 'created'} successfully`, 'success');
      onSuccess(response.data); // This sends the new data back to the parent page
    } else {
      showToast(response.message || `Failed to ${isEdit ? 'update' : 'create'} variant.`, 'error');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-2">
      <Controller
        name="name"
        control={control}
        render={({ field }) => (
          <Input
            label="Variant Name"
            id="name"
            placeholder="e.g., Steampunk Romance"
            error={errors.name?.message}
            {...field}
          />
        )}
      />
      <Controller
        name="description"
        control={control}
        render={({ field }) => (
          <Textarea
            label="Description"
            id="description"
            placeholder="Describe this genre variant..."
            error={errors.description?.message}
            rows="6"
            {...field}
          />
        )}
      />
      <div className="flex justify-end space-x-3 pt-2">
        <Button type="button" variant="secondary" onClick={() => setShowModal(false)}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" disabled={buttonLoading}>
          {buttonLoading ? 'Saving...' : (isEdit ? 'Update Variant' : 'Create Variant')}
        </Button>
      </div>
    </form>
  );
};

export default GenreVariantForm;
