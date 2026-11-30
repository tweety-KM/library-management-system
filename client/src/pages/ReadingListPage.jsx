import { Link } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

export default function ReadingListPage() {
  const { readingList, dispatch } = useReadingList();

  return (
    <main className="mx-auto max-w-2xl space-y-4 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Reading List</h1>
        {readingList.length > 0 && (
          <button
            onClick={() => dispatch({ type: "CLEAR_LIST" })}
            className="text-sm underline"
          >
            Clear list
          </button>
        )}
      </div>
      {readingList.length === 0 ? (
        <p>
          Your reading list is empty.{" "}
          <Link to="/" className="underline">
            Browse the catalog
          </Link>
        </p>
      ) : (
        <ul className="space-y-2">
          {readingList.map((b) => (
            <li
              key={b.id}
              className="flex items-center justify-between rounded border p-3"
            >
              <Link to={`/books/${b.id}`}>
                <span className="font-semibold">{b.title}</span>
                <span className="text-gray-600"> by {b.author}</span>
              </Link>
              <button
                onClick={() => dispatch({ type: "REMOVE_BOOK", payload: b.id })}
                className="text-sm text-red-600 underline"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}