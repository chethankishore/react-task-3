import CountryCard from "./CountryCard";

function CountryList({ countries, view }) {
  if (countries.length === 0) {
    return <h2 className="text-center">No countries found</h2>;
  }

  if (view === "grid") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
        {countries.map((country, index) => (
          <CountryCard key={index} country={country} />
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto mt-6">
      <table className="min-w-full bg-white shadow-md rounded-lg">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 text-left">Flag</th>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Capital</th>
            <th className="p-3 text-left">Population</th>
            <th className="p-3 text-left">Region</th>
          </tr>
        </thead>
        <tbody>
          {countries.map((country, index) => (
            <tr key={index} className="border-b">
              <td className="p-3">
                <img
                  src={country.flags?.png}
                  alt={country.name?.common}
                  className="w-12 h-8 object-cover"
                />
              </td>
              <td className="p-3">{country.name?.common}</td>
              <td className="p-3">
                {country.capital?.[0] || "N/A"}
              </td>
              <td className="p-3">
                {country.population?.toLocaleString()}
              </td>
              <td className="p-3">{country.region}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CountryList;