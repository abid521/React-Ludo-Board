import { useState } from "react";

const App = () => {
  const [moves, setMoves] = useState({
    blue: 0,
    yellow: 0,
    green: 0,
    red: 0,
  });

  let updateBlue = () => {
    setMoves((prevMoves) => {
      return { ...prevMoves, blue: prevMoves.blue + 1 };
    });
  };
  let updateYellow = () => {
    setMoves((prevMoves) => {
      return { ...prevMoves, yellow: prevMoves.yellow + 1 };
    });
  };

  let updateGreen = () => {
    setMoves((prevMoves) => {
      return { ...prevMoves, green: prevMoves.green + 1 };
    });
  };

  let updateRed = () => {
    setMoves((prevMoves) => {
      return { ...prevMoves, red: prevMoves.red + 1 };
    });
  };
  return (
    <center>
      <p>Blue moves= {moves.blue}</p>
      <button className=" btn btn-primary" onClick={updateBlue}>
        +1
      </button>

      <p>Yellow moves= {moves.yellow}</p>
      <button className=" btn btn-warning" onClick={updateYellow}>
        +1
      </button>

      <p>Green moves= {moves.green}</p>
      <button className=" btn btn-success" onClick={updateGreen}>
        +1
      </button>

      <p>Red moves= {moves.red}</p>
      <button className=" btn btn-danger" onClick={updateRed}>
        +1
      </button>
    </center>
  );
};

export default App;
