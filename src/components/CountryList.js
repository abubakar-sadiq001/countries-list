function CountryList({
  countries,
  keys,
  onSelectCountry,
  onSetVisible,
  theme,
}) {
  const {
    flags: { png, alt },
    name: { common },
    cca2: id,
    population,
    region,
    capital,
  } = countries;

  function handleSelectCountry(id) {
    onSelectCountry(id);
    onSetVisible(true);
  }

  return (
    <>
      <li key={keys} onClick={() => handleSelectCountry(id)}>
        <div className="flags-container">
          <img src={png} alt={alt} />
          {/* CountryBG*/}
        </div>
        <div
          className="description"
          style={{
            backgroundColor: theme ? "#fff" : "hsl(209, 23%, 22%)",
            boxShadow: theme ? "0px 0px 10px rgb(204, 188, 204)" : "",
            color: theme ? "hsl(200, 15%, 8%)" : "#fff",
          }}
        >
          <h2
            style={{
              fontWeight: "800",
            }}
          >
            {common}
          </h2>

          <p
            style={{
              fontSize: "17px",
              color: theme ? "hsl(200, 15%, 8%)" : "#fff",
              fontWeight: "700",
            }}
          >
            Population:{" "}
            <span
              style={{
                color: theme ? "hsl(209, 23%, 22%)" : "hsl(0, 0%, 98%)",
                fontWeight: theme ? "450" : "300",
                fontSize: "16px",
              }}
            >
              {new Intl.NumberFormat().format(population)}
            </span>
          </p>
          <p
            style={{
              fontSize: "17px",
              color: theme ? "hsl(200, 15%, 8%)" : "#fff",
              fontWeight: "700",
            }}
          >
            Region:{" "}
            <span
              style={{
                color: theme ? "hsl(209, 23%, 22%)" : "hsl(0, 0%, 98%)",
                fontWeight: theme ? "450" : "300",
                fontSize: "16px",
              }}
            >
              {region}
            </span>
          </p>
          <p
            style={{
              fontSize: "17px",
              color: theme ? "hsl(200, 15%, 8%)" : "#fff",
              fontWeight: "700",
            }}
          >
            Capital:{" "}
            <span
              style={{
                color: theme ? "hsl(209, 23%, 22%)" : "hsl(0, 0%, 98%)",
                fontWeight: theme ? "450" : "300",
                fontSize: "16px",
              }}
            >
              {capital}
            </span>
          </p>
        </div>
      </li>
    </>
  );
}

export default CountryList;
