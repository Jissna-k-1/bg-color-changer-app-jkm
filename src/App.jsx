import { useState } from "react";
import "./App.css";
import { FaArrowDownLong } from "react-icons/fa6";

function App() {
  const [color, setColor] = useState("#ffffff");

  const handleChangeColor = (newColor) => {
    setColor(newColor);
  };

 

  return (
    <div
      style={{
        backgroundColor: color,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transition: "0.3s ease",
      }}>
        <h1 style={{textShadow: "2px 2px 5px white"}}>Background Color Changer</h1>
      <h4>click the box to change the color</h4>
       <FaArrowDownLong />
      <input type="color" value={color} onChange={(e) => handleChangeColor(e.target.value)} style={{width: "100px", height: "50px",border: "none",cursor: "pointer",marginTop: "20px",}} />
    

      <p style={{ marginTop: "20px", fontSize: "20px", textShadow: "2px 2px 5px white",fontWeight:'600' }}>Current Color: <strong style={{color:'yellowgreen', textShadow:'none'}}>{color}</strong></p>
    </div>
  );
}

export default App;
