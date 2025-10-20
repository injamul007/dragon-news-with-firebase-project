import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

const Register = () => {
  const [nameError, setNameError] = useState("");
  const { createUser, setUser, updateUser } = use(AuthContext);
  const navigate = useNavigate()

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.username.value;
    if (name.length < 5) {
      setNameError("Name should be more than 5 character");
      return;
    } else {
      setNameError("");
    }
    const photo = form.photoUrl.value;
    const email = form.email.value;
    const password = form.password.value;
    // console.log("registering", name, photo, email, password);

    createUser(email, password)
      .then((result) => {
        const user = result.user;
        // console.log(user);
        updateUser({displayName: name, photoURL: photo})
        .then(()=> {
          setUser({...user, displayName: name, photoURL: photo});
        })
        .catch(error => {
          console.log(error.message)
          setUser(user)
        })
        navigate('/');
        toast.success('Registration Successfully')
        e.target.reset();
      })
      .catch((error) => {
        console.log(error.message);
        // setError(error.message)
      });
  };

  return (
    <div className="flex justify-center items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <h2 className="text-2xl font-bold text-center py-4 border-b border-gray-200">
            Register your account
          </h2>
          <form onSubmit={handleRegister}>
            <fieldset className="fieldset">
              {/* name */}
              <label className="label">Your Name</label>
              <input
                type="text"
                name="username"
                className="input"
                placeholder="Enter your name"
                required
              />
              {nameError && (
                <p className="text-red-500">{nameError}</p>
              )}
              {/* photo */}
              <label className="label">Photo URL</label>
              <input
                type="photo"
                name="photoUrl"
                className="input"
                placeholder="Your Photo URL"
                required
              />
              {/* email */}
              <label className="label">Email address</label>
              <input
                type="email"
                name="email"
                className="input"
                placeholder="Email"
                required
              />
              {/* password */}
              <label className="label">Password</label>
              <input
                type="password"
                name="password"
                className="input"
                placeholder="Password"
                required
              />
              <button type="submit" className="btn btn-neutral mt-4 bg-primary">
                Register
              </button>
            </fieldset>
          </form>
          <p className="text-center">
            Already have an account? please{" "}
            <Link className="text-secondary" to={"/auth/login"}>
              Login
            </Link>{" "}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
