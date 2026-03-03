import React, { useReducer } from 'react'

const initialvalue = { count: 0 }

function reducer(state, action) {
    switch (action.type) {
        case "increment":
            return { count: state.count + 1 }
        case "decrement":
            return { count: state.count - 1 }
        default:
            return state
    }
}


const UseReducer = () => {
    const [state, dispatch] = useReducer(reducer, initialvalue)
    return (
        <div>
            count:{state.count}
            <button onClick={() => dispatch({ type: "increment" })}>increment</button>
            <button onClick={() => dispatch({ type: "decrement" })}>decrement</button>
        </div>
    )
}

export default UseReducer
