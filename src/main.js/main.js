import React, { useState } from 'react';

export default function Main() {

const [count, setCount] = useState(0);
const[data,setdata] = useState('');

console.log(data)
const handelclick = () =>{
    setCount(count+1);
}

const handeclchange = (e) => {
    setdata(e.target.value);
}

const handelless = () => {
    setCount(count-1);
}
  return (
<>
 <p>count{count}</p>

<button onClick={handelclick}>
    add me 
</button>

<button onClick={handelless}>
    Less Then 
</button>

<form onChange={handeclchange}>
    <input placeholder='enter'/>
    <button>
        clear
    </button>


</form>
    <div>
        {data}
        
    </div>


</>
)
}
