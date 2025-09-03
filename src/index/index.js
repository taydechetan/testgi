import React, { useState } from 'react'

export default function Index() {
    const[task,setTask] =useState('');
    const[taskList,settaskList] =useState([]);

    console.log("tasklist",taskList);

    const handelclick = () => {
     if(task.trim() === '') return;

     const newlist = [...taskList,task]
     settaskList(newlist);
     setTask('');
    }


    const deleteTask = (index) => {
        const newList = taskList.filter((_, i) => i !== index);
        settaskList(newList);
    }

  return (
    <>
    <input  
    placeholder=''
    value={task}
    onChange={(e) => setTask(e.target.value)}
    />   

    <button onClick={handelclick}>add</button> 

    <div style={{margin:"20px auto"}}>
        {taskList.map((value,index) => (
            <p>{value}</p>
        ))}
    </div>

    <ul style={{listStyle:'none'}}>
        {
            taskList.map((value,index) => (
        <li key={index} style={{margin:'10px'}}>
          <button onClick={() => deleteTask(index)}>delete</button>
        </li>
            ))}
    </ul>
        
    </>
)}
