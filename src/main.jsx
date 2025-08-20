import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// ✅ Correct way to import Bootstrap CSS
import "bootstrap/dist/css/bootstrap.min.css";

// ✅ Also import JS bundle (important for navbar toggler, dropdowns, etc.)
import "bootstrap/dist/js/bootstrap.bundle.min";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
