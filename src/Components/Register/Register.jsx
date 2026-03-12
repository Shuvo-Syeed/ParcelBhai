import React from 'react'
import Loti from 'lottie-react'
import assets from '../../assets/regi.json'
const Register = () => {
  const handleRegister =(e)=>{
    //handle register logic
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    console.log(email, password);

  }
return (
  <div className="flex min-h-screen items-center justify-center bg-orange-200">
       <form onSubmit={handleRegister}>
    <fieldset className="fieldset bg-base-200 border-base-200 rounded-box w-xs border p-8">
      
     
      <h1
        className="fieldset-legend text-center justify-center"
        style={{
          fontSize: "40px",
          fontWeight: "bold",
        }}
      >
  Register Now
      </h1>
     
      <label className="label">Email</label>
      <input type="email" name="email" className="input" placeholder="Email" />

      <label className="label">Password</label>
      <input type="password" name="password" className="input" placeholder="Password" />
      <div><a className='link link-hover'>forgot password?</a></div>
      <button className="btn btn-neutral mt-4 w-full">
       Register Now
      </button>

    </fieldset>
    </form>
    <Loti style={{width:740}} animationData={assets} loop={true} />
  </div>
);
}

export default Register
