/* Background with Fish Theme */
import { useState } from "react";
import "./customerlogin.css";
import Cookies from "js-cookie"
import {useNavigate} from "react-router-dom"

export const CustomerLogin = ({setIsSignup}) => {
  const [loginDetails, setLoginDetails] = useState({
    email: "",
    password: "",
  });
  const navigate=useNavigate()

  const onChangeEmail = (e) => {
    setLoginDetails((prev) => ({ ...prev, email: e.target.value }));
  };

  const onChangePassword = (e) => {
    setLoginDetails((prev) => ({ ...prev, password: e.target.value }));
  };
const onSuccessfulLogin=(jwtToken)=>{
  Cookies.set("jwtToken",jwtToken,{expires:7})
  navigate("/")
  setIsSignup(false)

}
  const handleSubmit = async (e) => {

    e.preventDefault();
    const url="http://localhost:3003/customer/login"
    const options={
      method:"POST",
      headers:{
        "Content-Type":"application/json",
        "Accept":"application/json",
        
      },
      body:JSON.stringify(loginDetails)


    }
    const response=await fetch(url,options)
    try{
    if (response.ok){
      const output=await response.json()
      onSuccessfulLogin(output.jwtToken)

    }
  }
  catch(e){
    console.log(e.message)
  }
    
  };

  return (
    
      <div className="customerlogin-box">
        <h2 className="customerlogin-title">Customer Login</h2>
        <form onSubmit={handleSubmit}>
          <label className="customerlogin-label">
            Email:
            <input
              type="email"
              value={loginDetails.email}
              onChange={onChangeEmail}
              required
              className="customerlogin-input"
            />
          </label>

          <label className="customerlogin-label">
            Password:
            <input
              type="password"
              value={loginDetails.password}
              onChange={onChangePassword}
              required
              className="customerlogin-input"
            />
          </label>

          <button type="submit" className="customerlogin-button">
            Login
          </button>
        </form>
      </div>
    
  );
};
