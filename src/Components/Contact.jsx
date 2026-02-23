import React from 'react'
import { useSearchParams } from 'react-router-dom'

function Contact() {

  const [searchparams, setSearchparams]= useSearchParams();
  return (
    <div>
      {/* http://localhost:5173/contact?name=kani */}
<p>Name: {searchparams.get("name")}</p>
<p>Phone No: {searchparams.get("phoneno")}</p>

<button className="btn btn-primary m-3"  
onClick={()=>setSearchparams({email:"kaninadar6648@gmail.com"})}>Set Serach Parameters</button>
    </div>
  )
}

export default Contact