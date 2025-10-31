import React, { useState } from 'react'

const Content = () => {

let [items, setitems]= useState([
    {id:1, label:"Html& CSS", checked:true},
     {id:2, label:"js", checked:true},
      {id:3, label:"React js", checked:false},

])



return <main>
  <div>
    <input type="text"/>
    <button>Add</button>
  </div>

  <ul>
    {
      items.map((item)=>{
        return (
          <li key={item.id}>
            <input type="checkbox"  checked={item.checked}/>
            <label>{item.label}</label> 
            <button tabIndex={0}>Delete </button>
          </li>

        )

      })
    }
  </ul>
  </main>

}

export default Content
