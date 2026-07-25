import { useState } from "react";
import { Link , useNavigate} from "react-router-dom";
import { register } from "../services/authService";
import  { AxiosError } from "axios";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

function RegisterPage(){
    const[firstName,setFirstName]= useState("");
    const[lastName,setLastName]= useState("");
    const[email,setEmail]= useState("");
    const[password,setPassword] = useState("");
 
    const[loading,setLoading] = useState(false);
    const[message,setMessage] = useState("");
    const[error,setError] = useState("");
    const[validationError,setValidationError] = useState("");
    const navigate = useNavigate();
    useDocumentTitle("Register");

  const handleSubmit= async(e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();

    setError("");
    setMessage("");
    setValidationError("");

    if(!firstName.trim()){
       setValidationError("First name is required");
       return;
    }
    if(!lastName.trim()){
       setValidationError("Last name is required");
       return;
    }
     if(!email.trim()){
       setValidationError("Email is required");
       return;
    }
    const emailRegex =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if(!emailRegex.test(email)){
   setValidationError( "Please enter a valid email.");
   return;
  }
  if(!password.trim()){
    setValidationError("Password is required.");
    return;
  }
  if(password.length<6){
setValidationError("Password must be at least 6 charectors.");
return;
  }

    try{
      setLoading(true);
      await register({firstName,lastName,email,password});
      setMessage("User registered successfuly");

      setTimeout(()=>{
        navigate("/login");
      }, 2000);

    setFirstName("");
    setLastName("");
    setEmail("");
    setPassword("");

    }catch (err: unknown) {
  if (err instanceof AxiosError) {
    setError(
      typeof err.response?.data === "string"
        ? err.response.data
        : "Registration failed."
    );
  } else {
    setError("Registration failed.");
  }

}finally{
   setLoading(false);
    }
  }


    return(
        <div>
            <h2>Register</h2>
            {
              message && (
              <p>
                 {message}
              </p>
                         )
            }
            {
              error && (
               <p>
                {error}
               </p>
                       )
             }

             {
              validationError && (
               <p>
                {validationError}
               </p>
              )
              }

            <form onSubmit={handleSubmit}>
                <div>
                    <label>First Name</label>
                    <br/>
                    <input type="text" value={firstName} onChange={(e)=>setFirstName(e.target.value)}/>
                </div>
                <br/>
                 <div>
                    <label>Last Name</label>
                    <br/>
                    <input type="text" value={lastName} onChange={(e)=>setLastName(e.target.value)}/>
                </div>
                <br/>
                 <div>
                    <label>Email</label>
                    <br/>
                    <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                </div>
                <br/>
                 <div>
                    <label>Password</label>
                    <br/>
                    <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                </div>
                <br/>
                
                <button type="submit" disabled={loading}>
                 {
                 loading ? "Registering..." : "Register"
                  }
                </button>

            </form>
            <br />
        <p>
            Already have an account?
            {" "}
            <Link to="/login">
            Login
            </Link>
        </p>
        </div>
    );
}

export default RegisterPage;