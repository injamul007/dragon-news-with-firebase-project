import React, { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

const Login = () => {
  const [error, setError] = useState('')
  const {loginUser} = use(AuthContext)

  const location = useLocation()

  const navigate = useNavigate();


  const handleLogin = (e)=> {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value
    // console.log('login', email, password)

    setError('')
    
    loginUser(email, password)
    .then(result => {
      const user = result.user
      toast.success(`${user.email} Login Successfully`)
      e.target.reset();
      navigate(`${location.state ? location.state : '/'}`)
    })
    .catch(error => {
      // console.log(error.message)
      setError(error.message)
    })
  }

  return (
    <div className="flex justify-center items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <h2 className="text-2xl font-semibold text-center py-4 border-b border-gray-200">
            Login your account
          </h2>
          <form onSubmit={handleLogin}>
            <fieldset className="fieldset">
              {/* email */}
              <label className="label">Email address</label>
              <input type="email" name="email" className="input" placeholder="Email" required />
              {/* password */}
              <label className="label">Password</label>
              <input type="password" name="password" className="input" placeholder="Password" required />
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button type="submit" className="btn btn-neutral mt-4 bg-primary">Login</button>
            </fieldset>
          </form>
          {
            error && <p className="text-center text-red-500">{error}</p>
          }
          <p className="text-center">
            Don't have an account? please{" "}
            <Link className="text-secondary" to={"/auth/register"}>
              Register
            </Link>{" "}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
