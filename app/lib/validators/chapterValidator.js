import { z } from 'zod';

const wordCount = (str) => {
    return str ? str.trim().split(/\s+/).length : 0;
};

export const chapterSchema = z.object({
    title: z.string().min(1, { message: "Chapter title must be at least 1 characters." }),
    content: z.string()
        .nonempty({ message: "Chapter content is required." })
        .refine(value => wordCount(value) >= 1, { message: "Chapter content must be at least 1 word." })
        .refine(value => wordCount(value) <= 5000, { message: "Chapter content cannot exceed 5000 words." })
});
