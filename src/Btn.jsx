


export default function Btn({setNum, num}) {
  return (
    <div>
           <button
        onClick={() => {
          setNum(num + 1);
        }}>+</button>
           <button
        onClick={() => {
          setNum(num - 1);
        }}>-</button>
           <button
        onClick={() => {
          setNum(0);
        }}>reset</button>

    </div>
  )
}
