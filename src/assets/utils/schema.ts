import z from "zod";

const MAX_FILE_SIZE = 1024 * 50;
const ACCEPTED_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

const computeSizeEnglish = () => {
  const result = MAX_FILE_SIZE / (1024 * 1024);
  if (result > 1) {
    return `${result} MB`;
  } else if (result < 1) {
    return `${result * 1024} KB`;
  } else {
    return `appropriate size`;
  }
};
export const formSchema = z.object({
  fullName: z.string().min(5, "Full Name is required"),
  bio: z.string().min(10, "Please provide a comprehensive bio"),
  instagram: z.url().min(5, "Please provide a valid instagram url"),
  x: z.url().min(5, "Please provide a valid X url"),
  github: z.url().min(5, "Please provide a valid github url"),
  profilePic: z
    .any()
    .refine((files) => {
      return files?.size <= MAX_FILE_SIZE;
    }, `Max image size is ${computeSizeEnglish()} `)
    .refine(
      (files) => ACCEPTED_IMAGE_MIME_TYPES.includes(files?.type),
      "Only .jpg, .jpeg, .png and .webp formats are supported.",
    ),

  backgroundPic: z
    .any()
    .refine((files) => {
      return files?.size <= MAX_FILE_SIZE;
    }, `Max image size is ${computeSizeEnglish()} `)
    .refine(
      (files) => ACCEPTED_IMAGE_MIME_TYPES.includes(files?.type),
      "Only .jpg, .jpeg, .png and .webp formats are supported.",
    ),
});

export type FormSchemaValues = z.infer<typeof formSchema>;
