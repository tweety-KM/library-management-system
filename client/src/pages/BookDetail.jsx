import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { useReadingList } from "../context/ReadingListContext";

export default function BookDetail() {
  const { id } = useParams();
  const { readingList, dispatch } = useReadingList();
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

  const inList = book && readingList.some((b) => b.id === book.id);

  const toggleList = () => {
    if (inList) {
      dispatch({ type: "REMOVE_BOOK", payload: book.id });
    } else {
      dispatch({
        type: "ADD_BOOK",
        payload: { id: book.id, title: book.title, author: book.author },
      });
    }
  };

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
            Availability: {book.availableCopies} of {book.totalCopies} copies
            available
          </p>
          <button
            onClick={toggleList}
            className="rounded bg-black px-3 py-2 text-white"
          >
            {inList ? "Remove from reading list" : "Add to reading list"}
          </button>
        </>
      )}
    </main>
  );
}