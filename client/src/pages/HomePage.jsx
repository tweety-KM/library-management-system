import { useEffect, useState } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import BookGrid from "../components/BookGrid";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [genreId, setGenreId] = useState("");
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/genres`)
      .then((res) => setGenres(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <main className="mx-auto max-w-5xl space-y-4 p-6">
      <h1 className="text-2xl font-bold">Library Catalog</h1>
      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchBar onSearch={setSearch} />
        <select
          className="rounded border px-3 py-2"
          value={genreId}
          onChange={(e) => setGenreId(e.target.value)}
        >
          <option value="">All genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </div>
      <BookGrid search={search} genreId={genreId} />
    </main>
  );
}