import React, { useState } from 'react'

export default function Task() {
  const [data , setdata]=useState([])
  const [inputvalue , setinputvalue]=useState("")
  const [show, setShow] = useState(false)
  const [select, setselect] = useState(1)
  const numItems = data.length
  const numPacked = data.filter((item) => item.completed).length
  const percentage = numItems > 0 ? (numPacked * 100) / numItems : 0
function add() {
    if (inputvalue.trim() !== "") {
      setdata([...data, { text: inputvalue,text2 : select, completed: false }]);
      setinputvalue("");
      setselect(1);
      setShow(true); 
    }
  }
  function handleinput(e){
    setinputvalue(e.target.value)
  }
  function selectinput(e){
    setselect(e.target.value)
  }
  const toggleComplete = (index) => {
    setdata(data.map((item, i) => i === index ? { ...item, completed: !item.completed } : item));
  };
  const deleteItem = (index) => {
  setdata((prevData) => prevData.filter((el, i) => i !== index));
};
  return (
    <>
    <div>
      <h2 className='text-uppercase fs-1 text-center'> 🏝️ Far Away 🧳</h2>
      <form action="" className='d-flex add-form'>
        <h3>What do you need for your 😍 trip?</h3>
        <select onChange={selectinput} value={select} >
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
          <option value="11">11</option>
          <option value="12">12</option>
          <option value="13">13</option>
          <option value="14">14</option>
          <option value="15">15</option>
          <option value="16">16</option>
          <option value="17">17</option>
          <option value="18">18</option>
          <option value="19">19</option>
          <option value="20">20</option>
        </select>
        <input type="text" placeholder="item....." aria-label="Username" aria-describedby="addon-wrapping" onChange={handleinput} value={inputvalue}/>
        <button type="button" onClick={add} className='add'>ADD</button>
      </form>
      <div className="list">
  {show && (
    <ul className="list-unstyled  text-center">
      {data.map((item, index) => (
        <li  className=" d-flex align-items-center rounded w-25 ms-2">
          <input className="form-check-input me-2" type="checkbox" onChange={() => toggleComplete(index)} />
          <span className="flex-grow-1 text-truncate" style={{ textDecoration: item.completed ? "line-through" : "none",cursor: 'default'}}>
                      {item.text2}

                      {item.text}
                    </span>
          <span className="border-0" style={{ cursor: 'pointer' }} onClick={() => deleteItem(index)}>
            ❌
          </span>
        </li>
      ))}
    </ul>
  )}
</div>
<div className="complete text-center">
  <h3>{numItems === 0 
              ? "Start adding some items to your packing list 🚀" 
              : `💼 You have ${numItems} items on your list, and you already packed ${numPacked} (${percentage}%)`
            }</h3>
</div>
    </div>
    </>
  )
}
