import React from "react";
import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import { useFavorites } from "../context/FavoritesContext";

type Meal = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strInstructions: string;
  [key: string]: any;
};

const RecipeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const url = id ? `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}` : null;
  const { data, loading, error } = useFetch<{ meals: Meal[] }>(url);
  const meal = data?.meals?.[0];
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!meal) return <p>Recipe not found</p>;

  const ingredients: { ingredient: string; measure: string }[] = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim()) ingredients.push({ ingredient: ing, measure: measure || "" });
  }

  const fav = isFavorite(meal.idMeal);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">{meal.strMeal}</h1>
      <div className="mb-4">
        <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full max-w-md rounded" />
      </div>

      <div className="mb-4">
        <button
          onClick={() => (fav ? removeFavorite(meal.idMeal) : addFavorite(meal.idMeal))}
          className="px-3 py-1 border rounded"
        >
          {fav ? "Remove from Favorites" : "Add to Favorites"}
        </button>
      </div>

      <h2 className="font-semibold mb-2">Ingredients</h2>
      <ul className="list-disc pl-6 mb-4">
        {ingredients.map((it, idx) => (
          <li key={idx}>{it.ingredient} — {it.measure}</li>
        ))}
      </ul>

      <h2 className="font-semibold mb-2">Instructions</h2>
      <p style={{ whiteSpace: "pre-wrap" }}>{meal.strInstructions}</p>
    </div>
  );
};

export default RecipeDetail;
