"use client"

import { useActionState } from "react";

import { submitRequest, type FormState } from "../actions";

const initialState: FormState = {
  success: false,
  message: "",
  errors: {},
};

export default function RequestForm() {
  const [state, formAction, isPending] = useActionState(
    submitRequest,
    initialState,
  );

  return (
    <form action={formAction} noValidate className="flex flex-col">
      <label htmlFor="name">Ваше ім'я:</label>
      <input
        type="text"
        name="name"
        id="name"
        className="border-solid border-black border-[2px] p-[5px]"
      />
      {state.errors.name && (
        <p className="text-red-600 font-bold">{state.errors.name[0]}</p>
      )}
      <label htmlFor="email">Ваша пошта:</label>
      <input
        type="email"
        name="email"
        id="email"
        className="border-solid border-black border-[2px] p-[5px]"
      />
      {state.errors.email && (
        <p className="text-red-600 font-bold">{state.errors.email[0]}</p>
      )}
      <label htmlFor="comment">Ваше повідомлення:</label>
      <textarea
        name="comment"
        id="comment"
        placeholder="Розкажіть: яку книжку хочете отримати та чому"
        className="border-solid border-black border-[2px] p-[5px]"
      ></textarea>
      {state.errors.comment && (
        <p className="text-red-600 font-bold">{state.errors.comment[0]}</p>
      )}
      <button
        type="submit"
        disabled={isPending}
        className="text-white text-semibold bg-emerald-500 p-[5px]"
      >
        {isPending ? "Надсилаємо..." : "Надіслати"}
      </button>
      {state.message.includes("виправте") ? (
        <p aria-live="polite" className="text-red-600 font-bold">
          {state.message}
        </p>
      ) : (
        <p aria-live="polite" className="text-green-600 font-bold">
          {state.message}
        </p>
      )}
    </form>
  );
}
