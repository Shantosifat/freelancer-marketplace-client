import React, { use } from 'react';
import { AuthContext } from './AuthProvider';
import { Navigate } from 'react-router';
import Loading from '../components/Loading';

const Privateroute = ({children}) => {
    const {user,loading} = use(AuthContext)
    // console.log(user);

    if(loading){
    return <Loading></Loading>
  }
    // jdi user thake
    if (user && user?.email) {
    return children;
  }

    // jdi lofin na thake taile login page e navigate krte hbe
  return <Navigate state={location.pathname} to='/auth/login'></Navigate>

};

export default Privateroute;
// import React, { use } from "react";

// import { Navigate, useLocation } from "react-router";
// import { AuthContext } from "./AuthProvider";
// import Loading from "../components/Loading";


// const PrivateRoute = ({ children }) => {
//   // jdi user login thake
//   const { user,loading } = use(AuthContext);
//   const location = useLocation();
// //   console.log(location);

//   if(loading){
//     return <Loading></Loading>
//   }
//   // console.log(user);
//   if (user && user?.email) {
//     return children;
//   }
//   // jdi lofin na thake taile login page e navigate krte hbe
//   return <Navigate state={location.pathname} to='/auth/login'></Navigate>
// };

// export default PrivateRoute;
