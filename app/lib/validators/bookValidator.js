import { z } from 'zod';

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
        .min(10, { message: "Description must be at least 10 characters long." })
        .max(1000, { message: "Description cannot be more than 1000 characters." }),
    bookCover: z.any().refine(files => files?.length === 1, { message: 'Book cover is required.' }),
    chapters: z.array(z.object({
        title: z.string().min(3, { message: "Chapter title must be at least 3 characters." }),
        content: z.string()
            .nonempty({ message: "Chapter content is required." })
            .min(10, { message: "Chapter content must be at least 10 characters long." })
            .max(3000, { message: "Chapter content cannot be more than 3000 characters." })
    })).min(1, { message: "At least one chapter is required." })
});

