import "./App.css";
import { useState } from "react";
import Btn from "./Btn";
import Num from "./Num";
function App() {
  const [num, setNum] = useState(0);
  const [num1, setNum2] = useState('');
  const [num2, setNum3] = useState(0);
  const [ravno, setRavno] = useState(0);
 

  return (
    
    <div className="App">
      <Num  numState={num}/>
      <Btn setNum={setNum} num={num}/>
      <input value={num1} onChange={e => setNum2(+e.target.value)} placeholder="0" />
      <input value={num2} onChange={e => setNum3(+e.target.value)} placeholder="0" />
      <button onClick={()=> setRavno(num1 +num2)}>+</button>
      <button onClick={() => setRavno (num1-num2)}>-</button>
      <button onClick={() => setRavno(num1* num2)}>*</button>
      <button onClick={() => setRavno(num1/ num2)}>/</button>
      <h3>{ravno}</h3>
    </div>
  );
}

export default App;
