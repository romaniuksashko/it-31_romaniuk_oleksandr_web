"use client"

import { useState } from "react";

import "../globals.css"

export default function Search({
  books,
}: {
  books: {
    key: string;
    title: string;
    subtitle: string;
    first_publish_year: number;
    author_name: string[];
  }[];
}) {
  const [search, setSearch] = useState("");

  const filteredBooks = books.filter((book) => book.title.toLowerCase().includes(search));

  return (
    <>
      <div className="flex items-center gap-[10px] mb-[15px]">
        <label htmlFor="search">
          Знайти книгу:
        </label>
        <input
          type="text"
          id="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="border-[2px] p-[5px]"
        />
      </div>

      <ul className="grid grid-cols-5 gap-[10px]">
        {filteredBooks.map(
          ({ key, title, subtitle, first_publish_year, author_name }) => (
            <li key={key} className="p-[10px] bg-purple-200">
              <h3 className="font-bold text-center">{title}</h3>
              <p className="font-semibold text-center">{subtitle}</p>
              <p>Рік видання: {first_publish_year}</p>
              <p>Автори: {author_name.join(", ")}</p>
            </li>
          ),
        )}
      </ul>
    </>
  );
}
