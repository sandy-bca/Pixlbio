// import React, { useState } from "react";


// function Crud(){

//     const [name,setname]=useState('')
//     const [input,setInput]=useState([])

//     const Handlefunc =()=> {
//           setInput([...input, name])
//         console.log(input)
//     }


//     return(

// <>
// <input type="text" value={name} onChange={(e)=>setname(e.target.value)}/>

// <button onClick={Handlefunc}>clickme</button>


// <ul>
//     {

//      input.map((value.index))=>(

//      )



//     }




// </ul>


// </>


//     )

// }
// export default Crud;



import React, { useState } from 'react';

function Curd() {
    const [input, setInput] = useState('');
    const [items, setItems] = useState([]);

    const HandleAdd = () => {
        console.log("Clicking", input)
        setItems([...items, input])
        setInput('')
    }

    const HandleEdit = (index) => {
        const newValue = prompt('Enter Value', items[index])
        const oldValue = [...items]
        oldValue[index] = newValue
        console.log("Checking-Items", oldValue)
        setItems(oldValue)
    }

    const HandleDelete = (index) => {
        const value = items.toSpliced(index, 1)
        setItems(value)
    }


    return (
        <>
            <input type="text" value={input} onChange={(e)=>setInput(e.target.value)} />

            <button onClick={HandleAdd}>Click</button>

            {/* {input} */}
            <ul>
                {
                    items.map((value, index) => (
                        <li key={index}>
                            {value}
                            <button onClick={() => HandleEdit(index)}>Edit</button>
                            <button onClick={() => HandleDelete(index)}>Delete</button>


                        </li>
                    ))
                }
            </ul>
        </>
    )
}
export default Curd;

