import { useState } from "react"
import "./form.css" 
const Form=()=>{
    const [email,setEmail]=useState(" ");
    const [password,setPassword]=useState(" ");
    const [result,setResult]=useState([]);
    
    const submitHandler=(e)=>{
        e.preventDefault()
        const data={email:email, password:password }
       
        setResult([data]);
    }
    return(
        <>
        <div className="container">

        <form onSubmit={submitHandler}>
            <div className="input11">

            <label>Enter Email</label>
            <input type="email" className="input1" value={email} onChange={(e)=>setEmail(e.target.value)} />
            </div>
            <div className="input22">

            <label>Enter Password</label>
            <input type="password" className="input1" value={password} onChange={(e)=>setPassword(e.target.value)} />
            </div>
            <button type="submit">Submit</button>
        </form>
        </div>
        <div>
            {
               
                    result.map((value)=>{
                        console.log(value)
                        return(
                            <>
                            
                            <h1>Email:{value.email}</h1>

                             <h1>password:{value.password}</h1>
                            </>
                        )
                    })
                
            }        </div>
        </>
    )
}
export default Form