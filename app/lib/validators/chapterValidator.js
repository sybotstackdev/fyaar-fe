import { z } from 'zod';

const wordCount = (str) => {
    return str ? str.trim().split(/\s+/).length : 0;
};

export const chapterSchema = z.object({
    title: z.string().min(3, { message: "Chapter title must be at least 3 characters." }),
    content: z.string()
        .nonempty({ message: "Chapter content is required." })
        .refine(value => wordCount(value) >= 5, { message: "Chapter content must be at least 5 words." })
        .refine(value => wordCount(value) <= 5000, { message: "Chapter content cannot exceed 5000 words." })
});
