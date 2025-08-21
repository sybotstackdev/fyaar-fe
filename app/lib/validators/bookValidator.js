import { z } from 'zod';

const wordCount = (str) => {
    return str ? str.trim().split(/\s+/).length : 0;
};


export const bookSchema = z.object({
    genre: z.string().nonempty({ message: "Genre is required." }),
    plot: z.string().nonempty({ message: "Plot is required." }),
    narrative: z.string().nonempty({ message: "Narrative is required." }),
    author: z.string().nonempty({ message: "Author is required." }),
    location: z.string().nonempty({ message: "Location is required." }),
    spiceMood: z.string().nonempty({ message: "Spice & Mood is required." }),
    ending: z.string().nonempty({ message: "Ending is required." }),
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

