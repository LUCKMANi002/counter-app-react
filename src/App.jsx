
import './App.css'
import Counter from './counter'
import React from 'react'


function App() {

    const [count , setCount] = React.useState(0)

 

function counts(){
  setCount(count +1)
  console.log("add namba")
}
function dicriz(){
  setCount(count - 1)
  console.log("add namba")
}
function resert(){
   setCount(0)
}


  return (
      <>     
       

        <Counter>
            <h1>{count}</h1>
            <p className='paragraph'> namna bora ya kujifunza codding <br />
                ingia mtandaoni tafta scrimba kisha jifunze 
                utapata mafunzo borakutoka scrimmba
            </p>
            
            <div className='clicksButton'>
                        
                  <button onClick={counts}>increase count</button>
                  <button onClick={dicriz}>decrease count</button>
                  <button onClick={resert}>reset count</button>
            </div>
            
        </Counter>

      </>
  )
  
      
   
      

          
}

export default App
