import React from "react";
import Button from "./Button";

function Container({ buttons, handleClick, display }) {
  return (
    <div className="calculator">
      <input type="text" className="display" value={display} readOnly />

      <div className="buttons">
        {buttons.map((btn, index) => (
          <Button
            key={index}
            value={btn.value}
            className={btn.className}
            onClick={handleClick}
          />
        ))}
      </div>
    </div>
  );
}

export default Container;