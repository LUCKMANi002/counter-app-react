
import React from "react"
function Counter({children}){

  

    return(
        <div className="couter">
              
              <h1 className="heading1">Counter App</h1>
               {children}
              
        </div>
    )
}

export default Counter