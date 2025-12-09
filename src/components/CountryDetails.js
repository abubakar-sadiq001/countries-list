import React, { useEffect, useState } from "react";
import Details from "./Details";
import Loader from "./Loader";

function CountryDetails({ selectedCountry, onSetVisible, theme }) {
  const [country, setCountry] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const derived = country
    ?.map((country) => country)
    .find((x) => x.cca2 === selectedCountry);

  const borders = derived?.borders;

  useEffect(
    function () {
      function handleBackSpace(e) {
        if (e.code === "Backspace") {
          onSetVisible(false);
        }
      }

      document.addEventListener("keydown", handleBackSpace);

      return function () {
        document.removeEventListener("keydown", handleBackSpace);
      };
    },
    [onSetVisible]
  );

  useEffect(function () {
    async function getDetails() {
      try {
        setIsLoading(true);
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,flags,capital,population,region,subregion,languages,cca2,currencies"
        );
        const data = await res.json();

        setIsLoading(false);

        if (!res.ok) throw new Error("Failed while fetching");

        setCountry(data.map((x) => x));
      } catch (err) {
        console.log(err.message);
      }
    }
    getDetails();
    setIsLoading(false);
  }, []);

  if (!derived) return null;

  return (
    <section>
      {isLoading ? (
        <Loader />
      ) : (
        <Details
          onSetVisible={onSetVisible}
          theme={theme}
          derived={derived}
          borders={borders}
        />
      )}
    </section>
  );
}

const MemoizedCountryDetails = React.memo(CountryDetails);

export default MemoizedCountryDetails;
