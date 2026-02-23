import React, { useEffect } from 'react'

function Child({data}) {
    useEffect(()=>{
            console.log("Child Component",data);
        });

        return(
    <div>Child Component</div>
  )
}

export default React.memo(Child);