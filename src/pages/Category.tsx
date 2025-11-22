import React from "react";
import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import RecipeCard from "../components/RecipeCard";

const CategoryPage: React.FC = () => {
  const { categoryName } = useParams<{ categoryName: string }>();
  const url = categoryName ? `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(categoryName)}` : null;
  const { data, loading, error } = useFetch<{ meals: { idMeal: string; strMeal: string; strMealThumb: string }[] }>(url);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  const meals = data?.meals || [];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">{categoryName}</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {meals.map(m => (
          <RecipeCard key={m.idMeal} id={m.idMeal} title={m.strMeal} thumb={m.strMealThumb} />
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;
