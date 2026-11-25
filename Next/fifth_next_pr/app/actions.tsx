"use server";

import { email, success, z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2, "Має бути щонайменше дві літери"),
  email: z.email("Неправильно введена пошта"),
  comment: z.string().min(5, "Має бути щонайменше п'ять літер"),
});

export type FormState = {
  success: boolean,
  message: string
  errors: {
    name?: string[],
    email?: string[],
    comment?: string[]
  }
}

export async function submitRequest(_prev: FormState, formData: FormData) {
  const result = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    comment: formData.get("comment")
  });

  if (!result.success) {
    return {
      success: false,
      message: "Заповніть форму ще раз: виправте помилки",
      errors: z.flattenError(result.error).fieldErrors,
    }
  }

  return {
    success: true,
    message: "Форму успішно заповнено. Повідомлення про рішення прийде на вашу електронну пошту найближчим часом",
    errors: {},
  }
}
