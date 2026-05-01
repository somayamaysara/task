import React, { useState } from 'react'

export default function Counter() {
    const [count,setcount] = useState(0)
    function update(){
        setcount(count+1)
    }
return (
    <div className='text-center m-5'>
    <h1 className='text-secondary'>{count}</h1>
    <button className='btn btn-danger w-25'onClick={update}>+</button>   
    </div>
)
}
