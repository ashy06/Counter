import react, {useState} from "react";
function FunctionCounter(props) {
    const [count, setCount] = useState(0);

    const incCount = () => {
        setCount(count+1);
    }

    const decCount = () => {
        if(count > 0) setCount(count-1);
    }
    return (
        <div className={props.className}>
            <h3>Function Counter</h3>
            <div className='App-content'>
                <button onClick = {() => decCount()}>-</button>
                <p>{count}</p>
                <button onClick = {() => incCount()}>+</button>
            </div>
        </div>
    )

}
export default FunctionCounter;