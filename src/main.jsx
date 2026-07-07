// Entry point of the react application
import React from "react";
import ReactDOM from "react-dom/client";
// ReactDOM ko use karnay ka maqsab ya hota hian kay takay hum react components ko HTML page may render karwa skay.
import App from "./App.jsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  // StrictMode ka kam hota hain ---> highlights problems in development.
  <React.StrictMode>
    <BrowserRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>
);

// 1. Finds root div from index.html
// 2. Starts React (ReactDOM)
// 3. Renders <App /> (your full application)