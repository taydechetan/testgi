import React from 'react'
import Main from '../main.js/main';
import Index from '../index/index';
import Abc from '../demo/abc';

export default function Publicrouter() {
  return (
    <> 
    <div>
      <Main/>
    </div>

    <div style={{marginTop:"100px",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <Index/>
    </div>

   <div>
    <Abc/>
   </div>
    
    </>
  )
}
