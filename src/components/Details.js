import arrowLeftDark from "../icons/arrow-left-svgrepo-com-dark.svg";
import arrowLeftLight from "../icons/arrow-left-svgrepo-com-light.svg";

function Details({ onSetVisible, theme, derived, borders }) {
  return (
    <div className="wrapper">
      <div className="flag-wrapper">
        <div className="back-btn-wrapper" onClick={() => onSetVisible(false)}>
          <button
            style={{
              backgroundColor: theme ? "#fff" : "hsl(209, 23%, 22%)",
              boxShadow: theme
                ? "0px 0px 5px rgb(190, 175, 190)"
                : "0px 0px 5px hsl(207, 26%, 17%)",
              color: theme ? "hsl(200, 15%, 8%)" : "#fff",
            }}
          >
            <img
              src={theme ? arrowLeftDark : arrowLeftLight}
              alt="left arrow light"
              className="light-left-arr"
            />{" "}
            <span>Back</span>
          </button>
        </div>
        <img src={derived.flags.png} alt={derived.flags.alt} />
      </div>
      <div className="details">
        <h2
          className="common-name"
          style={{
            color: theme ? "hsl(200, 15%, 8%)" : "#fff",
          }}
        >
          {derived.name.common}
        </h2>
        <p
          className="native-name"
          style={{
            color: theme ? "hsl(200, 15%, 8%)" : "#fff",
          }}
        >
          Native Name:{" "}
          <span
            style={{
              color: theme ? "hsl(200, 15%, 8%)" : "hsl(0, 0%, 83%)",
            }}
          >
            {Object.values(derived?.name?.nativeName)
              .map((ntn) => ntn.common)
              .join(", ")}
          </span>
        </p>
        <p
          style={{
            color: theme ? "hsl(200, 15%, 8%)" : "#fff",
          }}
        >
          Population:{" "}
          <span
            style={{
              color: theme ? "hsl(200, 15%, 8%)" : "hsl(0, 0%, 83%)",
            }}
          >
            {new Intl.NumberFormat().format(derived?.population)}
          </span>
        </p>
        <p
          style={{
            color: theme ? "hsl(200, 15%, 8%)" : "#fff",
          }}
        >
          Region:{" "}
          <span
            style={{
              color: theme ? "hsl(200, 15%, 8%)" : "hsl(0, 0%, 83%)",
            }}
          >
            {derived.region}
          </span>
        </p>
        <p
          style={{
            color: theme ? "hsl(200, 15%, 8%)" : "#fff",
          }}
        >
          Sub Region:{" "}
          <span
            style={{
              color: theme ? "hsl(200, 15%, 8%)" : "hsl(0, 0%, 83%)",
            }}
          >
            {derived.subregion}
          </span>
        </p>
        <p
          style={{
            color: theme ? "hsl(200, 15%, 8%)" : "#fff",
          }}
        >
          Capital:{" "}
          <span
            style={{
              color: theme ? "hsl(200, 15%, 8%)" : "hsl(0, 0%, 83%)",
            }}
          >
            {derived.capital}
          </span>
        </p>
        <div>
          <p
            style={{
              color: theme ? "hsl(200, 15%, 8%)" : "#fff",
            }}
          >
            Top Level Domain:{" "}
            <span
              style={{
                color: theme ? "hsl(200, 15%, 8%)" : "hsl(0, 0%, 83%)",
              }}
            >
              {derived.tld?.join("")}
            </span>
          </p>
          <p
            style={{
              color: theme ? "hsl(200, 15%, 8%)" : "#fff",
            }}
          >
            Currency:{" "}
            <span
              style={{
                color: theme ? "hsl(200, 15%, 8%)" : "hsl(0, 0%, 83%)",
              }}
            >
              {Object.values(derived?.currencies)
                ?.map((c) => c.name)
                ?.join(", ")}
            </span>
          </p>
          <p
            className="languages"
            style={{
              color: theme ? "hsl(200, 15%, 8%)" : "#fff",
            }}
          >
            Languages:{" "}
            <span
              style={{
                color: theme ? "hsl(200, 15%, 8%)" : "hsl(0, 0%, 83%)",
              }}
            >
              {Object.values(derived?.languages)
                ?.map((l) => l)
                ?.join(", ")}
            </span>
          </p>
        </div>
        <div
          style={{
            color: "white",
          }}
        >
          <h3
            style={{
              color: theme ? "hsl(200, 15%, 8%)" : "#fff",
            }}
          >
            Borders Countries:{" "}
            {borders !== undefined ? (
              borders?.map((border, i) => (
                <button
                  className="border"
                  key={i}
                  style={{
                    cursor: "pointer",
                    backgroundColor: theme ? "#fff" : "hsl(209, 23%, 22%)",
                    boxShadow: theme
                      ? "0px 0px 5px hsl(207, 52%, 8%)"
                      : "0px 0px 5px hsl(207, 26%, 17%)",
                    color: theme ? "hsl(200, 15%, 8%)" : "#fff",
                  }}
                >
                  {border}
                </button>
              ))
            ) : (
              <button
                className="border"
                style={{
                  cursor: "default",
                  backgroundColor: theme ? "#fff" : "hsl(209, 23%, 22%)",
                  boxShadow: theme
                    ? "0px 0px 5px hsl(300, 7.50%, 73.70%)"
                    : "0px 0px 5px hsl(207, 26%, 17%)",
                  color: theme ? "hsl(200, 15%, 8%)" : "#fff",
                }}
              >
                No border
              </button>
            )}
          </h3>
        </div>
      </div>
    </div>
  );
}

export default Details;
