import React, { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";
import Swal from "sweetalert2";

const Login = () => {
  const { signIn, googleSign } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    console.log({ email, password });

    // signin
    signIn(email, password)
      .then((result) => {
        console.log(result.user);
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        console.log(error);
        
      });
  };

  // google
  const handleGoogleSignIn = () => {
    googleSign()
      .then((result) => {
        const user = result.user;
        console.log(user);
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="card bg-base-100 mx-auto max-w-xl shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-4xl font-bold">Login now!</h1>
        <form onSubmit={handleLogin} className="fieldset">
          <label className="label">Email</label>
          <input
            type="email"
            className="input w-full"
            placeholder="Email"
            name="email"
            required
          />
          <label className="label">Password</label>
          <div className="relative mb-3">
            <input
              name="password"
              type={showPassword ? "text" : "password"} // ← toggle input type
              className="input w-full pr-12"
              placeholder="Password"
              required
            />
            <span
              className="absolute inset-y-0 right-3 flex items-center cursor-pointer"
              onClick={() => setShowPassword(!showPassword)} // ← toggle state
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
          <div>
            <a className="link link-hover">Forgot password?</a>
          </div>
          <p className="text-sm text-red-600 mt-2">
            For password verification, please ensure your password contains at
            least one uppercase letter, one lowercase letter, and is a minimum
            of 6 characters long.
          </p>
          <button className="btn btn-neutral mt-4">Login</button>
          <button
            onClick={handleGoogleSignIn}
            className="btn btn-secondary btn-outline w-full my-3"
          >
            <FaGoogle size={18}></FaGoogle> LogIn with Google
          </button>
          <p className="font-semibold text-center pt-4">
            Don't Have An Account?{" "}
            <Link
              to="/auth/signup"
              className="text-red-600 text-xl hover:underline"
            >
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
