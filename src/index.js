import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import MemoizedApp from "./App";
import "./App.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <MemoizedApp />
  </StrictMode>
);
