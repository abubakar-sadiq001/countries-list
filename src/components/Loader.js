function Loader({ theme }) {
  return (
    <div className="loading-wrapper">
      <span className={theme ? "loader-light" : "loader"}></span>
    </div>
  );
}

export default Loader;
