import themeIcon2 from "../icons/moon (2).png";
import themeIcon1 from "../icons/moon.png";

function Nav({ theme, onSetTheme }) {
  return (
    <nav>
      <h1
        style={{
          color: theme ? "hsl(207, 26%, 17%)" : "#fff",
          fontWeight: 800,
        }}
      >
        Where in the world?
      </h1>
      <div onClick={() => onSetTheme((theme) => !theme)}>
        <img
          src={theme ? themeIcon1 : themeIcon2}
          alt="theme icon"
          width="25px"
        />
        <span
          className="mode-txt"
          style={{
            color: theme ? "hsl(207, 26%, 17%)" : "#fff",
            fontWeight: "600",
          }}
        >
          Dark Mode
        </span>
      </div>
    </nav>
  );
}

export default Nav;
