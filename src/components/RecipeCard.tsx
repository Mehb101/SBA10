import React from "react";
import { Link } from "react-router-dom";

type Props = {
  id: string;
  title: string;
  thumb?: string;
};

const RecipeCard: React.FC<Props> = ({ id, title, thumb }) => (
  <Link to={`/recipe/${id}`} className="block border rounded overflow-hidden hover:shadow-md">
    {thumb && <img src={thumb} alt={title} className="w-full h-44 object-cover" />}
    <div className="p-3">
      <h3 className="font-semibold">{title}</h3>
    </div>
  </Link>
);

export default RecipeCard;
