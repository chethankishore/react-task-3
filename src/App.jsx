import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import CountryList from "./components/CountryList";

function App() {
  const [countries, setCountries] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [view, setView] = useState("grid");

  useEffect(() => {
    const fetchCountries = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch countries");
        }

        const data = await response.json();

        setCountries(data);
        setFiltered(data);
      } catch (err) {
        setError(err.message);
      }

      setLoading(false);
    };

    fetchCountries();
  }, []);

  const handleSearch = (query) => {
    const filteredResults = countries.filter((country) =>
      country.name.common.toLowerCase().includes(query.toLowerCase())
    );
    setFiltered(filteredResults);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
         Country Explorer
      </h1>

      <div className="flex justify-center mb-4">
        <SearchBar onSearch={handleSearch} />
      </div>

      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setView("grid")}
          className={`px-4 py-2 rounded ${
            view === "grid"
              ? "bg-blue-500 text-white"
              : "bg-gray-300"
          }`}
        >
          Grid View
        </button>

        <button
          onClick={() => setView("table")}
          className={`px-4 py-2 rounded ${
            view === "table"
              ? "bg-blue-500 text-white"
              : "bg-gray-300"
          }`}
        >
          Table View
        </button>
      </div>

      {loading && (
        <h2 className="text-center text-lg font-medium">
          Loading...
        </h2>
      )}

      {error && (
        <h2 className="text-center text-red-500 font-medium">
          {error}
        </h2>
      )}

      {!loading && !error && (
        <CountryList countries={filtered} view={view} />
      )}
    </div>
  );
}

export default App;