import React, { useEffect, useState } from 'react';

const Color = () => {
  const [typeOfColor, setTypeOfColor] = useState('hex');
  const [color, setColor] = useState('#000000');

  // Generates a random integer between 0 and len-1
  function randomCol(len) {
    return Math.floor(Math.random() * len);
  }

  // Generates a random hex color string
  function getHexColor() {
    const hex = ['0', 1, 2, 3, 4, 5, 6, 7, 8, 9, 'A', 'B', 'C', 'D', 'E', 'F'];
    let start = '#';
    for (let i = 0; i < 6; i++) {
      start += hex[randomCol(hex.length)];
    }
    setColor(start);
  }

  // Generates a random RGB color string
  function getRGBColor() {
    const r = randomCol(256);
    const g = randomCol(256);
    const b = randomCol(256);
    setColor(`rgb(${r},${g},${b})`);
  }

  const generateColor = () => {
    if (typeOfColor === 'hex') {
      getHexColor();
    } else {
      getRGBColor();
    }
  };

  useEffect(()=>{
    if(typeOfColor ==='hex') getHexColor();
    else getRGBColor();
  },[typeOfColor])

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        background: color,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setTypeOfColor('hex')}>Generate Hex</button>
        <button onClick={() => setTypeOfColor('rgb')}>Generate RGB</button>
      </div>

      <button onClick={generateColor}>Generate Random Color</button>

      <div
        style={{
          marginTop: 30,
          color: 'white',
          fontSize: 50,
          textAlign: 'center',
          textShadow: '1px 1px 2px black',
        }}
      >
        <h1>{typeOfColor.toUpperCase()}</h1>
        <h3>{color}</h3>
      </div>
    </div>
  );
};

export default Color;

