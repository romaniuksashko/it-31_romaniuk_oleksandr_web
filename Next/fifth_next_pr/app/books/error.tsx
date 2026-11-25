"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <>
      <p>Виникла помилка. Будь ласка спробуйте перезавантажити сторінку</p>
      <button type="button" onClick={() => reset()}></button>
    </>
  );
}
