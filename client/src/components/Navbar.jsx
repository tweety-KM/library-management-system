import { Link, useLocation, useNavigate } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

export default function Navbar() {
  const { readingList } = useReadingList();
  const navigate = useNavigate();
  useLocation(); // re-renders on navigation so the login state stays current
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="flex flex-wrap items-center gap-4 border-b px-6 py-3">
      <Link to="/" className="font-bold">
        Library
      </Link>
      <Link to="/reading-list">
        Reading List{" "}
        <span className="rounded-full bg-gray-200 px-2 text-sm">
          {readingList.length}
        </span>
      </Link>
      <Link to="/book-space">Book a Space</Link>
      <div className="ml-auto flex gap-4">
        {token ? (
          <button onClick={logout} className="underline">
            Log out
          </button>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}