import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar: React.FC = () => {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = q.trim();
    if (!trimmed) return;
    navigate(`/search?query=${encodeURIComponent(trimmed)}`);
    setQ("");
  };

  return (
    <header className="mb-6">
      <nav className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-xl font-bold">Recipes</Link>
          <Link to="/favorites" className="text-sm text-gray-600">Favorites</Link>
        </div>

        <form onSubmit={onSubmit} className="flex items-center gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search recipes..."
            className="border px-2 py-1 rounded"
          />
          <button className="px-3 py-1 border rounded">Search</button>
        </form>
      </nav>
    </header>
  );
};

export default Navbar;
