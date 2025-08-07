'use client';

import { useState } from 'react';
import type { Book } from '@/lib/types';
import AddBookForm from '@/components/books/AddBookForm';
import BookCard from '@/components/books/BookCard';

const initialBooks: Book[] = [
  { id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
  { id: '2', title: 'To Kill a Mockingbird', author: 'Harper Lee' },
  { id: '3', title: '1984', author: 'George Orwell' },
  { id: '4', title: 'Pride and Prejudice', author: 'Jane Austen' },
];

export default function Home() {
  const [books, setBooks] = useState<Book[]>(initialBooks);

  const handleAddBook = (book: Omit<Book, 'id'>) => {
    setBooks([...books, { ...book, id: crypto.randomUUID() }]);
  };

  const handleUpdateBook = (
    id: string,
    updatedBook: Omit<Book, 'id'>
  ) => {
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, ...updatedBook } : book
      )
    );
  };

  const handleDeleteBook = (id: string) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  return (
    <main className="container mx-auto p-4 md:p-8">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
          Digital Bookshelf
        </h1>
        <p className="mt-2 text-muted-foreground">
          Your personal corner for books and inspiration.
        </p>
      </header>

      <div className="mx-auto mb-12 max-w-2xl">
        <AddBookForm onAddBook={handleAddBook} />
      </div>

      {books.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onUpdate={handleUpdateBook}
              onDelete={handleDeleteBook}
            />
          ))}
        </div>
      ) : (
        <div className="py-12 text-center">
          <p className="text-muted-foreground">Your bookshelf is empty. Add a book to get started!</p>
        </div>
      )}
    </main>
  );
}
