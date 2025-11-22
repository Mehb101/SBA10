import React from "react";
import { useLocation } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import RecipeCard from "../components/RecipeCard";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const SearchResults: React.FC = () => {
  const q = useQuery().get("query") || "";
  const url = q ? `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(q)}` : null;
  const { data, loading, error } = useFetch<{ meals: any[] }>(url);

  if (!q) return <p>Type a search query in the navbar.</p>;
  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  const meals = data?.meals || [];

  if (!meals || meals.length === 0) return <p>No results found for "{q}".</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Search results for "{q}"</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {meals.map((m: any) => (
          <RecipeCard key={m.idMeal} id={m.idMeal} title={m.strMeal} thumb={m.strMealThumb} />
        ))}
      </div>
    </div>
  );
};

export default SearchResults;
