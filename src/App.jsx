
import { useEffect, useState } from "react";
import Country from "./Components/Country";

function App() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch(
          "https://openapi.programming-hero.com/api/all"
        );

        const data = await response.json();

        setCountries(data);



      } catch (error) {
        console.log("Error fetching data:", error);
      } 
    };

    fetchCountries();
  }, []);

  return (
    <div className="App bg-blue-200 p-3">
      <h1 className="text-2xl italic font-bold text-center ">World Countries</h1>

      <h3 className="text-xl font-semibold mb-3 text-center">Total Countries: {countries.length}</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {countries.map((country) => (
            <Country key={country.cca3} country={country} />
          ))}
        </div>
      
    </div>
  );
}

export default App;
