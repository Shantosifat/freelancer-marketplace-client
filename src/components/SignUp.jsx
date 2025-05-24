import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";

const SignUp = () => {
  const { createUser, googleSign } = use(AuthContext);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  // console.log(object);
  const handleSignUp = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const address = form.address.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
    console.log({ name, address, photo, email, password });

    // Password validation
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const isLongEnough = password.length >= 6;

    if (!hasUppercase) {
      alert("Password must contain at least one uppercase letter.");
      return;
    }
    if (!hasLowercase) {
      alert("Password must contain at least one lowercase letter.");
      return;
    }
    if (!isLongEnough) {
      alert("Password must be at least 6 characters long.");
      return;
    }

    // createUser

    createUser(email, password)
      .then((result) => {
        console.log(result.user);
        navigate('/')
      })
      .catch((error) => {
        console.log(error);
      });
    form.reset();
  };

  // google
  const handleGoogleSignUp = () => {
    googleSign()
      .then((result) => {
        const user = result.user;
        console.log(user);
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="card bg-base-100  mx-auto max-w-xl shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-4xl font-bold">Sign Up now!</h1>
        <form onSubmit={handleSignUp} className="fieldset">
          <label className="label">Name</label>
          <input
            type="text"
            className="input w-full"
            placeholder="Name"
            name="name"
            required
          />
          <label className="label">Address</label>
          <input
            type="text"
            className="input w-full"
            placeholder="address"
            name="address"
            required
          />
          <label className="label">Photo</label>
          <input
            type="text"
            className="input w-full"
            placeholder="Photo Url"
            name="photo"
            required
          />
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
              type={showPassword ? "text" : "password"}
              className="input w-full pr-10"
              placeholder="Password"
              required
            />
            <span
              className="absolute top-3 right-3 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
          <p className="text-sm text-red-600 mt-2">
            For password verification, please ensure your password contains at
            least one uppercase letter, one lowercase letter, and is a minimum
            of 6 characters long.
          </p>

          <button className="btn btn-neutral mt-4">SignUp</button>
          <button
            onClick={handleGoogleSignUp}
            className="btn btn-secondary btn-outline w-full my-3"
          >
            <FaGoogle size={18}></FaGoogle> SignUp with Google
          </button>
          <div>
            <p className="font-semibold text-center text-xl pt-4">
              Already Have An Account ?{" "}
              <Link to="/auth/login" className="text-green-600 hover:underline">
                Login
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
