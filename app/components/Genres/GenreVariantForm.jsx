import React, { useEffect, useState } from 'react';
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
  relation: z.enum(['Title', 'Description'], {
    errorMap: () => ({ message: 'Please select a variant type' }),
  }),
});

const GenreVariantForm = ({ isEdit, variantData, onSuccess, showToast, setShowModal }) => {
  const { createGenreVariant, updateGenreVariant, buttonLoading } = useGenresApi();

  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(variantSchema),
    defaultValues: {
      name: variantData?.name || '',
      description: variantData?.description || '',
      relation: variantData?.relation || '',
    },
  });

  const onSubmit = async (data) => {
    const response = isEdit
      ? await updateGenreVariant(variantData._id, data)
      : await createGenreVariant(data);

    if (response.success) {
      onSuccess(response.data);
    } else {
      showToast(response.message || `Failed to ${isEdit ? 'update' : 'create'} variant.`, 'error');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-2">

      {/* Variant Type dropdown */}
      {!isEdit && (
        <Controller
          name="relation"
          control={control}
          render={({ field }) => (
            <div className="flex flex-col">
              <label htmlFor="relation" className="text-sm font-medium text-gray-700 mb-1">
                Select Variant Type
              </label>
              <select
                {...field}
                id="relation"
                className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="" disabled>-- Choose One Option --</option>
                <option value="Title">Title</option>
                <option value="Description">Description</option>
              </select>
              {errors.variantType && (
                <p className="text-sm text-red-600 mt-1">{errors.variantType.message}</p>
              )}
            </div>
          )}
        />
      )}

      {/* Name */}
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

      {/* Description */}
      <Controller
        name="description"
        control={control}
        render={({ field }) => (
          <Textarea
            label="Description"
            id="description"
            placeholder="Describe this variant..."
            error={errors.description?.message}
            rows="6"
            {...field}
          />
        )}
      />

      {/* Buttons */}
      <div className="flex justify-end space-x-3 pt-2">
        <Button type="button" variant="secondary" onClick={() => setShowModal(false)}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" disabled={buttonLoading}>
          {buttonLoading ? 'Saving...' : isEdit ? 'Update Variant' : 'Create Variant'}
        </Button>
      </div>
    </form>
  );
};

export default GenreVariantForm;
