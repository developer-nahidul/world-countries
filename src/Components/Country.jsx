function Country({ country }) {
  return (
    <div className="Country  bg-black text-white pl-4 pr-4 pt-2 pb-2 rounded-lg text-center">
      <h2>{country.name.common}</h2>

      <img className="mx-auto mb-2 mt-2"
        src={country.flags.flags.png}
        alt={country.name.common}
        width="150"
      />

      <p>Population: {country.population.population}</p>
    </div>
  );
}

export default Country;