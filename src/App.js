import React, { useEffect, useState } from "react";
import MemoizedCountryDetails from "./components/CountryDetails";
import CountryList from "./components/CountryList";
import ErrorMessage from "./components/Error";
import MemoizedHeader from "./components/Header";
import Loader from "./components/Loader";
import Nav from "./components/Nav";

function App() {
  const [theme, setTheme] = useState(JSON.parse(localStorage.getItem("theme")));
  const [query, setQuery] = useState("");
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedOption, setSelectedOption] = useState("Filter by Region");

  const derivedOptions = countries?.filter((country) => {
    if (selectedOption === "All") {
      return country.region;
    }
    if (selectedOption === "Africa") {
      return country.region === "Africa";
    }
    if (selectedOption === "America") {
      return country.region === "Americas";
    }
    if (selectedOption === "Asia") {
      return country.region === "Asia";
    }
    if (selectedOption === "Europe") {
      return country.region === "Europe";
    }
    if (selectedOption === "Oceania") {
      return country.region === "Oceania";
    }
    return country.region;
  });

  function handleSelectedCountry(id) {
    setSelectedCountry(id || null);
  }

  const regex = new RegExp(`${query}`, "i");
  const filtered = derivedOptions
    ?.map((c) => c)
    ?.filter((x) => x?.name?.common?.match(regex));

  useEffect(
    function () {
      localStorage.setItem("theme", JSON.stringify(theme));
    },
    [theme]
  );

  useEffect(
    function () {
      document.body.style.backgroundColor = theme
        ? "hsl(0, 0%, 98%)"
        : "hsl(207, 26%, 17%)";
    },
    [theme]
  );

  // Locale storage
  useEffect(
    function () {
      localStorage.setItem("theme", theme);
    },
    [theme]
  );

  useEffect(function () {
    async function getCountries() {
      try {
        setIsLoading(true);
        setError("");
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,flags,capital,population,region,subregion,languages,cca2,currencies"
        );
        // https://restcountries.com/v3.1/all
        const data = await res.json();
        setCountries(data);
        setIsLoading(false);

        if (!res.ok) {
          throw new Error("Somthdfething went wrong");
        }
      } catch (err) {
        console.log(err.message);
        setError(err.message);
      }
    }
    getCountries();
  }, []);

  return (
    <div>
      <header
        style={{
          backgroundColor: theme ? "white" : "hsl(209, 23%, 22%)",
          transition: "all .4s",
          boxShadow: theme
            ? "0px 0px 10px rgb(190, 175, 190)"
            : "0px 0px 10px  #1f1d1f",
        }}
      >
        <Nav theme={theme} onSetTheme={setTheme} />
      </header>
      <div className="main">
        {isVisible ? null : (
          <MemoizedHeader
            query={query}
            onSetQuery={setQuery}
            option={selectedOption}
            onSetOption={setSelectedOption}
            theme={theme}
          />
        )}
      </div>
      {/* {error && <ErrorMessage />} */}
      {error === "" ? "" : <ErrorMessage message={error} theme={theme} />}
      {isVisible === false ? (
        <>
          {isLoading && !error ? (
            <Loader theme={theme} />
          ) : (
            <Countries
              countryList={filtered}
              onSelectCountry={handleSelectedCountry}
              onSetVisible={setIsVisible}
              theme={theme}
            />
          )}
        </>
      ) : (
        <MemoizedCountryDetails
          selectedCountry={selectedCountry}
          onSetVisible={setIsVisible}
          theme={theme}
        />
      )}
    </div>
  );
}

function Countries({ countryList, onSelectCountry, onSetVisible, theme }) {
  return (
    <ul>
      {countryList?.map((country, i) => (
        <CountryList
          countries={country}
          key={i}
          onSelectCountry={onSelectCountry}
          onSetVisible={onSetVisible}
          theme={theme}
        />
      ))}
    </ul>
  );
}

const MemoizedApp = React.memo(App);

export default MemoizedApp;
