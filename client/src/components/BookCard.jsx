import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  return (
    <Link
      to={`/books/${book.id}`}
      className="block rounded border p-4 shadow-sm hover:shadow-md"
    >
      <h3 className="font-semibold">{book.title}</h3>
      <p className="text-sm text-gray-600">by {book.author}</p>
      {book.genre && (
        <span className="mt-2 inline-block rounded bg-gray-100 px-2 py-0.5 text-xs">
          {book.genre.name}
        </span>
      )}
    </Link>
  );
}