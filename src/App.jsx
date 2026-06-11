import { useEffect, useState } from "react";
import ProductsList from "./components/ProductsList";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
    } catch {
      setError("Błąd pobierania produktów");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products/categories");
      const data = await res.json();
      setCategories(data);
    } catch (err) {
      console.log(err);
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (loading) return <h2>Ładowanie...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="container">
      <h1>Sklep internetowy</h1>

      <SearchBar search={search} setSearch={setSearch} />

      <CategoryFilter
        categories={categories}
        category={category}
        setCategory={setCategory}
      />

      <ProductsList products={filteredProducts} />
    </div>
  );
}

export default App;