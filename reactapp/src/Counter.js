import { useState, useEffect } from "react";

export default function Counter() {
  const [bgColor, setBgColor] = useState("white");
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count:", count);
  }, [count]);

  function increment() {
    setCount(count + 1);
    setBgColor("pink"); 
  }

  function decrement() {
    setCount(count - 1);
    setBgColor("red"); 
  }

  function reset() {
    setCount(0);
    setBgColor("white"); 
  }

  return (
    <div
      style={{
        backgroundColor: bgColor,
        height: "100vh",
        padding: "20px",
        transition: "0.3s",
      }}
    >
      <h2>Count: {count}</h2>

      <button onClick={increment}>Increase Count</button>
      <button onClick={decrement}>Decrease Count</button>
      <button onClick={reset}>Reset Count</button>
    </div>
  );
}
export default Counter;
// import { useState, useEffect } from "react";

// export default function Counter() {
//   const [bgColor, setBgColor] = useState("white");
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     console.log("Count:", count);
//   }, [count]);

//   function red() {
//     setBgColor("red");
//   }

//   function blue() {
//     setBgColor("blue");
//   }

//   function green() {
//     setBgColor("green");
//   }

//   function increment() {
//     setCount(count + 1);
//   }
//   function decrement(){
//     setCoount(count - 1);
//   }
//   function reset(){
//     setCount(count=0);
//   }

//   return (
//     <div
//       style={{
//         backgroundColor: bgColor,
//         height: "100vh",
//         padding: "20px",
//       }}
//     >
//       <h2>Count: {count}</h2>

//       <button onClick={increment}>Increase Count</button>
//       <button onClick={decrement}>Decrease Count</button>
//       <button onClick={reset}>Reset Count</button>
//       <br />
//       <br />

//       <button onClick={red}>Red</button>
//       <button onClick={blue}>Blue</button>
//       <button onClick={green}>Green</button>
//     </div>
//   );
// }
// import { useState } from "react";

// function Counter() {
//   const [count, setCount] = useState(0);

//   function increment() {
//     setCount(count + 1);
//   }

//   function decrement() {
//     setCount(count - 1);
//   }

//   function reset() {
//     setCount(0);
//   }

//   return (
//     <div>
//       <h1>{count}</h1>

//       <button onClick={increment}>Increment</button>
//       <button onClick={decrement}>Decrement</button>
//       <button onClick={reset}>Reset</button>
//     </div>
//   );
// }
// export default Counter;