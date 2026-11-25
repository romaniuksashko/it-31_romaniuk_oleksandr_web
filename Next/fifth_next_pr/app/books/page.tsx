import "../globals.css"

import Search from "../components/Search";

type Book = {
  key: string;
  title: string;
  subtitle: string;
  first_publish_year: number;
  author_name: string[];
};

export default async function ReceivedBooks() {
  const response = await fetch(
    "https://openlibrary.org/search.json?q=javascript&limit=10",
    { next: { revalidate: 3600 } },
  );

  const data: Book[] = await response.json();
  const books = data.docs;

  if (!response.ok) {
    throw new Error("Помилка завантаження");
  }

  return (
    <section>
      <h2 className="text-center mb-[15px] font-bold">
        Список усіх книг у нашій бібліотеці
      </h2>
      <p className="text-center mb-[15px] font-bold bg-blue-500 text-white">
        Кількість книжок: {books.length}
      </p>
      <Search books={books} />
    </section>
  );
}