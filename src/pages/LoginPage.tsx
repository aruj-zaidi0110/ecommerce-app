import { useState } from "react";
import { login } from "../services/authService";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import type { AppDispatch } from "../store/store";
import { Link } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

function LoginPage(){

const[email,setEmail]= useState("");
const[password,setPassword]= useState("");
const dispatch = useDispatch<AppDispatch>();
const navigate = useNavigate();
const[error,setError]= useState("");
useDocumentTitle("Login");



const handleSubmit = async(e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    try{
        const result = await login({email,password});

        dispatch(
  loginSuccess({
    token: result.token,
     refreshToken: result.refreshToken,
    userName: result.name,
    role: result.role,
  })
);

navigate("/products");

    }catch(error){
        console.error(error);
        setError("Login Failed");
    }
};

return(
    <div>
        <h2>Login</h2>
        {
            error && (
              <ErrorMessage message={error}/>     
            )
        }
        <form onSubmit={handleSubmit}>
           <div>
            <label>Email</label>
            <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)}/>
           </div>
              <br />
              <div>
                <label>Password</label>
                <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
              </div>
              <br/>
             <button type="submit">
                Login
                </button>
                <br/>
                <p>
                   Don't have an account?{" "}
                <Link to="/register">
                   Register
                </Link>
                </p>
        </form>
    </div>
);

}

export default LoginPage;