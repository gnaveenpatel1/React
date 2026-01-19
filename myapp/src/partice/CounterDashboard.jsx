import { useEffect, useState } from "react";


const CounterDashboard = () => {

    const [count, setCount] = useState(0);

    //  Mounting (runs only once)
    useEffect(() => {
        console.log("Component Mounted");

        return () => {
            console.log("Component Unmounted");
        };
    }, []);

    //  Updating (runs when count changes)
    useEffect(() => {
        console.log("Count Updated:", count);
    }, [count]);


    const Increment = () => {

        if (count < 10) {

            setCount(count + 1);
        }
    }

    const Decrement = () => {

        if (count > 0) {

            setCount(count - 1)

        }

    }



    return (

        <>

            <h1>User Counter Dashboard</h1>
             <h2>Count: {count}</h2>

            <button onClick={Increment}>Increment</button>

            <button onClick={Decrement} disabled={count === 0}>Decrement</button>

           <div>{count === 10 && <p>Maximum reached!</p>}</div> 
        </>
    )
}

export default CounterDashboard;