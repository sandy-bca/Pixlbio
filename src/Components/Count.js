import React, { useState } from "react";

    //  Count

// function Count(){

//   const[state,setCount]= useState (0);

// const Handlefunc = () => {

//      setCount (state + 1)
// }



// return(
// <>

//        <h1>{state}</h1>
   
//    <button onClick={Handlefunc}>click me</button>





// </>


// );

// }


        //   Props

// function Count(props){

//     console.log(props)

// return(


// <div>
 
//  <p>{props.name}</p>
// <p>{props.age}</p>
// </div>


// );
// }


function Count(){

    const[name,setName]= useState("")
    const [storedValue, setStoreValue] = useState('')

    const HandleSubmit = () => {
        setStoreValue(name)
    }
    console.log(storedValue)
return( 

<>

<input type="text" onChange={(e)=>setName(e.target.value)}/>
<button onClick={HandleSubmit}>click me</button>

<h1>{storedValue}</h1>

</>



)



}
export default Count;