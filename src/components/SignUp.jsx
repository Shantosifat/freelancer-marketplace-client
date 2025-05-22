import React from "react";
import { Link } from "react-router";

const SignUp = () => {
  const handleSignUp = (e) => {
    e.preventDefault();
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
          />
          <label className="label">Address</label>
          <input
            type="text"
            className="input w-full"
            placeholder="address"
            name="address"
          />
          <label className="label">Photo</label>
          <input
            type="text"
            className="input w-full"
            placeholder="Photo Url"
            name="photo"
          />
          <label className="label">Email</label>
          <input
            type="email"
            className="input w-full"
            placeholder="Email"
            name="email"
          />
          <label className="label">Password</label>
          <input
            type="password"
            name="password"
            className="input w-full"
            placeholder="Password"
          />

          <button className="btn btn-neutral mt-4">SignUp</button>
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
