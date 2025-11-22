import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { FavoritesProvider } from "./context/FavoritesContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CategoryPage from "./pages/Category";
import RecipeDetail from "./pages/RecipeDetail";
import FavoritesPage from "./pages/Favorites";
import SearchResults from "./pages/SearchResults";

const App: React.FC = () => {
  return (
    <Router>
      <FavoritesProvider>
        <div className="container">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/category/:categoryName" element={<CategoryPage />} />
            <Route path="/recipe/:id" element={<RecipeDetail />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="*" element={<p>Page not found</p>} />
          </Routes>
        </div>
      </FavoritesProvider>
    </Router>
  );
};

export default App;
