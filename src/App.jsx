import React, { useState } from "react";
import "./App.css";
import Container from "./components/Container";

export default function App() {
  const [display, setDisplay] = useState("");

  const buttons = [
    { value: "C" }, { value: "1" }, { value: "2" },
    { value: "+" }, { value: "3" }, { value: "4" },
    { value: "-" }, { value: "5" }, { value: "6" },
    { value: "*" }, { value: "7" }, { value: "8" },
    { value: "/" }, { value: "=" }, { value: "9" },
    { value: "0", className: "zero" },
    { value: "." }
  ];

  const handleClick = (value) => {
    if (value === "C") {
      setDisplay("");
    } else if (value === "=") {
      try {
        setDisplay(eval(display)); // simple logic
      } catch {
        setDisplay("Error");
      }
    } else {
      setDisplay(display + value);
    }
  };

  return (
    <div className="container">
      <Container
        buttons={buttons}
        handleClick={handleClick}
        display={display}
      />
    </div>
  );
}