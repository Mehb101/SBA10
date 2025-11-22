import React, { useEffect, useState } from "react";
import { useFavorites } from "../context/FavoritesContext";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import RecipeCard from "../components/RecipeCard";

const FavoritesPage: React.FC = () => {
  const { favorites } = useFavorites();
  const [meals, setMeals] = useState<{ idMeal: string; strMeal: string; strMealThumb: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (favorites.length === 0) {
      setMeals([]);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);

    Promise.all(favorites.map((id) => fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`).then(r => r.json())))
      .then((results) => {
        if (cancelled) return;
        const extracted = results.map((res) => res.meals?.[0]).filter(Boolean).map((m: any) => ({
          idMeal: m.idMeal,
          strMeal: m.strMeal,
          strMealThumb: m.strMealThumb,
        }));
        setMeals(extracted);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Failed to load favorites");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [favorites]);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  if (favorites.length === 0) return <p>You have no favorites yet. Browse categories to add some.</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Your Favorites</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {meals.map(m => (
          <RecipeCard key={m.idMeal} id={m.idMeal} title={m.strMeal} thumb={m.strMealThumb} />
        ))}
      </div>
    </div>
  );
};

export default FavoritesPage;
