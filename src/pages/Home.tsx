import React from "react";
import useFetch from "../hooks/useFetch";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import { Link } from "react-router-dom";

type Category = {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
};

const Home: React.FC = () => {
  const { data, loading, error } = useFetch<{ categories: Category[] }>("https://www.themealdb.com/api/json/v1/1/categories.php");

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  const categories = data?.categories || [];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Categories</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {categories.map((c) => (
          <Link key={c.idCategory} to={`/category/${encodeURIComponent(c.strCategory)}`} className="border rounded overflow-hidden">
            <img src={c.strCategoryThumb} alt={c.strCategory} className="w-full h-44 object-cover" />
            <div className="p-3">
              <h3 className="font-semibold">{c.strCategory}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;
