import React, { useEffect, useState } from "react";
import axios from "axios";



function Todo(){
    const [inputodo,setinputodo]=useState("");

    const [apidata,setapidata]= useState([]);


    const handleinput =(event)=>{
        setinputodo(event.target.value)
    };
  


   useEffect(()=>{
    handleapiget()

   },[])

    const handleapiget = async () =>{
        let todolist =await axios.get("http://localhost:3000/todoList")
        
        setapidata(todolist.data)
        };

        const handleadd = async()=>{

            let body ={
                task: inputodo
            }

            let senddata =await axios.post("http://localhost:3000/todoList",body)

            setinputodo("")
            handleapiget()

        }

        const handledelete = async(id) =>{

            let deletedata = await axios.delete("http://localhost:3000/todoList/" + id)

            handleapiget()
         }

         const handleedit = async(data) =>{

            let promptdata = prompt("edit ur data",data.task)

            let body ={
                id: data.id,
                task: promptdata
            }

            let editdata = await axios.put("http://localhost:3000/todoList/" + data.id , body)
            handleapiget()
            

        };


    
    
  return(
    <div>
        <h1>Todo-List</h1>

        <input class="inp" value={inputodo} onChange={handleinput} placeholder="Enter your Todo"/>

        <button class="btn-sub"onClick={handleadd}>Submit</button>

        <div>
            <ol>
             {apidata.map((da)=>(
                
                <li>
                    {da.task}

                    
                    <button class="btn-del"onClick={()=>handledelete(da.id)}>Delete</button>

                    <button class="btn-edit" onClick={()=>handleedit(da)}>Edit</button>
                </li>
               

             ))}
              </ol>
        </div>

    </div>

  
  )
}

export default Todo                                   