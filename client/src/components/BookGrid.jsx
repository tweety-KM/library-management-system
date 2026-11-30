import { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "./BookCard";

export default function BookGrid({ search, genreId }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    axios
      .get(`${import.meta.env.VITE_API_URL}/books`, {
        params: {
  search: search || undefined,
  genreId: genreId || undefined,
  limit: 50,
},
      })
      .then((res) => {
        if (cancelled) return;
        setBooks(Array.isArray(res.data) ? res.data : res.data.data);
      })
      .catch(() => {
        if (!cancelled) setError("Could not load books. Please try again.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [search, genreId]);

  if (loading) return <p>Loading books...</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (books.length === 0) return <p>No books found.</p>;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((b) => (
        <BookCard key={b.id} book={b} />
      ))}
    </div>
  );
}