import React , {useEffect , useState} from "react";

// useEffect and useState Hook Function Component 


export default function Hooks() {
  
  const [name , setName] = useState("Aeiman") // useState also set in variable 

  useEffect(() => {  //Takes 2 ; 1 is arrow function and 2 is dependencies []
    document.title = `Hello , ${name}`
  } , [name])

  return(
    <div>
      <h1>I'm {name}</h1>
      <button onClick = {() => setName('Photographer')}>Change Name</button>
    </div>
  )
}