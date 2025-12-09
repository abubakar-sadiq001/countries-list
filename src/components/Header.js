import arrowDark from "../icons/down-arrow-svgrepo-com-dark.svg";
import arrowLight from "../icons/down-arrow-svgrepo-com-light.svg";
import searchIconDark from "../icons/search-svgrepo-com-black.svg";
import searchIconLight from "../icons/search-svgrepo-com-white.svg";

import React, { useState } from "react";

function Header({ query, onSetQuery, option, onSetOption, theme }) {
  const [openSelect, setOpenSelect] = useState(false);

  function handleOpenSelect() {
    setOpenSelect((s) => !s);
  }

  return (
    <>
      <form
        style={{
          backgroundColor: theme ? "hsl(0, 0%, 100%)" : "hsl(209, 23%, 22%)",
          boxShadow: theme ? "2px 2px 10px rgb(190, 175, 190)" : "",
        }}
      >
        <img
          src={theme ? searchIconDark : searchIconLight}
          width="35"
          alt=""
          draggable={false}
        />
        <input
          type="text"
          value={query}
          onChange={(e) => onSetQuery(e.target.value.trimStart())}
          placeholder="Search for a country..."
          style={{
            backgroundColor: theme ? "hsl(0, 0%, 100%)" : "hsl(209, 23%, 22%)",
            color: theme ? "hsl(207, 26%, 17%)" : "",
          }}
          className={theme ? "input-light" : ""}
        />
      </form>

      <div className="custom-select" onClick={() => handleOpenSelect()}>
        <div
          className="selected"
          style={{
            backgroundColor: theme ? "hsl(0, 0%, 100%)" : "hsl(209, 23%, 22%)",
            color: theme ? "hsl(207, 26%, 17%)" : "#fff",
            boxShadow: theme ? "2px 2px 10px rgb(237, 220, 237)" : "",
          }}
        >
          {option}
          <>
            <img
              src={theme ? arrowDark : arrowLight}
              alt="light"
              width="15px"
            />
          </>
        </div>

        {openSelect && (
          <div
            className="options"
            style={{
              backgroundColor: theme
                ? "hsl(0, 0%, 100%)"
                : "hsl(209, 23%, 22%)",
              color: theme ? "hsl(209, 23%, 22%)" : "#fff",
              boxShadow: theme ? "2px 2px 10px rgb(237, 220, 237)" : "",
            }}
          >
            <div
              className={theme ? "option-light" : "option"}
              onClick={() => onSetOption("All")}
            >
              All
            </div>
            <div
              className={theme ? "option-light" : "option"}
              onClick={() => onSetOption("Africa")}
            >
              Africa
            </div>
            <div
              className={theme ? "option-light" : "option"}
              onClick={() => onSetOption("America")}
            >
              America
            </div>
            <div
              className={theme ? "option-light" : "option"}
              onClick={() => onSetOption("Asia")}
            >
              Asia
            </div>
            <div
              className={theme ? "option-light" : "option"}
              onClick={() => onSetOption("Europe")}
            >
              Europe
            </div>
            <div
              className={theme ? "option-light" : "option"}
              onClick={() => onSetOption("Oceania")}
            >
              Oceania
            </div>
          </div>
        )}
      </div>
    </>
  );
}

const MemoizedHeader = React.memo(Header);

export default MemoizedHeader;
