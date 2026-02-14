import { useState, useEffect } from 'react'

import axios from 'axios'

function App() {

const [name,setName]=useState("");

const [email,setEmail]=useState("");

const [password,setPassword]=useState("");

const [courses,setCourses]=useState([]);

const register=()=>{

axios.post("http://localhost:5000/user/register",{

name,email,password,type:"student"

})

.then(res=>alert(res.data))

}

const login=()=>{

axios.post("http://localhost:5000/user/login",{

email,password

})

.then(res=>alert(res.data))

}

const addCourse=()=>{

axios.post("http://localhost:5000/course/addcourse",{

C_title:"React Course",

C_description:"Learn React",

C_price:"500"

})

.then(res=>alert(res.data))

}

const getCourses=()=>{

axios.get("http://localhost:5000/course/courses")

.then(res=>setCourses(res.data))

}

useEffect(()=>{

getCourses();

},[])

return (

<div>

<h1>Online Learning Platform</h1>

<input placeholder="Name"

onChange={(e)=>setName(e.target.value)}

/>

<input placeholder="Email"

onChange={(e)=>setEmail(e.target.value)}

/>

<input placeholder="Password"

onChange={(e)=>setPassword(e.target.value)}

/>

<br/>

<button onClick={register}>Register</button>

<button onClick={login}>Login</button>

<button onClick={addCourse}>Add Course</button>

<h2>Courses</h2>

{

courses.map((c)=>(

<p>{c.C_title}</p>

))

}

</div>

)

}

export default App

