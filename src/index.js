import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./components/styles.css";   // ✅ CORRECT PATH

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
