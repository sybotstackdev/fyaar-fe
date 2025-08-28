import { z } from 'zod';

const wordCount = (str) => {
    return str ? str.trim().split(/\s+/).length : 0;
};


export const bookSchema = z.object({
    genre: z.string().optional(),
    plot: z.string().optional(),
    narrative: z.string().optional(),
    author: z.string().nonempty({ message: "Author is required." }),
    location: z.string().optional(),
    spiceLevel: z.string().optional(),
    ending: z.string().optional(),
    tags: z.array(z.string()).min(1, { message: "At least one tag is required." }),
    title: z.string().min(3, { message: "Book title must be at least 3 characters." }),
    description: z.string()
        .nonempty({ message: "Book description is required." })
        .refine(value => wordCount(value) >= 5, { message: "Description must be at least 5 words." })
        .refine(value => wordCount(value) <= 1000, { message: "Description cannot exceed 1000 words." }),
    bookCover: z.any()
        .refine(files => files?.length === 1, { message: 'Book cover is required.' })
        .refine(files => files?.[0]?.size <= 10 * 1024 * 1024, { message: 'Max file size is 10MB.' })
        .refine(
            files => ['image/jpeg', 'image/png', 'image/webp'].includes(files?.[0]?.type),
            { message: '.jpg, .jpeg, .png, .webp files are accepted.' }
        ),
    chapters: z.array(z.object({
        title: z.string().min(3, { message: "Chapter title must be at least 3 characters." }),
        content: z.string()
            .nonempty({ message: "Chapter content is required." })
            .refine(value => wordCount(value) >= 5, { message: "Chapter content must be at least 5 words." })
            .refine(value => wordCount(value) <= 5000, { message: "Chapter content cannot exceed 5000 words." })
    })).min(1, { message: "At least one chapter is required." })
});

export const editBookSchema = z.object({
    title: z.string().min(3, { message: "Title must be at least 3 characters." }),
    description: z.string()
        .nonempty({ message: "Description is required." })
        .refine(value => wordCount(value) >= 5, { message: "Description must be at least 5 words." })
        .refine(value => wordCount(value) <= 1000, { message: "Description cannot exceed 1000 words." }),
    status: z.enum(['draft', 'published', 'unpublished']),

    author: z.string().nonempty({ message: "An author is required." }),
    genre: z.string().optional().nullable(),
    plot: z.string().optional().nullable(),
    narrative: z.string().optional().nullable(),
    ending: z.string().optional().nullable(),
    spiceLevel: z.string().optional().nullable(),
    location: z.string().optional().nullable(),
    tags: z.array(z.string()).min(1, { message: "At least one tag is required." }),
});

