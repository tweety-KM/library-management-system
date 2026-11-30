import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    axios
      .get(`${import.meta.env.VITE_API_URL}/books/${id}`)
      .then((res) => setBook(res.data))
      .catch((err) =>
        setError(
          err.response?.status === 404
            ? "Book not found."
            : "Could not load this book."
        )
      )
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <main className="mx-auto max-w-2xl space-y-3 p-6">
      <Link to="/" className="text-blue-600 underline">
        ← Back to catalog
      </Link>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {book && (
  <>
    <h1 className="text-2xl font-bold">{book.title}</h1>
    <p className="text-gray-600">by {book.author}</p>
    {book.genre && <p>Genre: {book.genre.name}</p>}
    <p>ISBN: {book.isbn}</p>
    <p>
      Availability: {book.availableCopies} of {book.totalCopies} copies available
    </p>
  </>
)}
    </main>
  );
}