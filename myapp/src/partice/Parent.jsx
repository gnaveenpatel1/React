import { useState } from "react"

import Child from "./Child";

const Parent = () => {


    const [counter, setCounter] = useState(0);



    return (

        <>
            <button onClick={() => setCounter(counter + 1)}>click</button>

            <Child data={counter}></Child>
        </>
    )
}

export default Parent;