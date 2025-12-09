function ErrorMessage({ message, theme }) {
  return (
    <div className="err-message-wrapper">
      <p className={theme ? "err-message-light" : "err-message"}>
        ⛔{message ? message : ""}
      </p>
    </div>
  );
}

export default ErrorMessage;
