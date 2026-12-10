import './App.css';
import {useState} from 'react';

const PLAYERX = "Player 1 - Xs";
const PLAYERO = "Player 2 - Os";

function App() {
  const [turn, setTurn] = useState(PLAYERX);
  const [values, setValues] = useState([
    ["X", "-", "-"],
    ["-", "-", "-"],
    ["-", "-", "-"]
  ]);

  return (
    <div className="App">
      <h2>TicTacToe</h2>
      <header className='myheader'>Turn of {turn}</header>
      <div>
        {
          values.map((rowValues, index) => {
            let row = rowValues.map((value, columnIndex) => {
              return <button>{value}</button>})
            return <div>{row}</div>
          })
        }
      </div>
    </div>
  );
}

export default App;
