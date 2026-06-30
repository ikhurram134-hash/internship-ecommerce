import React from "react";

import {
  Navigate
} from "react-router-dom";

import { auth } from "./FirebaseConfig";

function ProtectedRoute({ children }) {

  return auth.currentUser

    ? children

    : <Navigate to="/" />;
}

export default ProtectedRoute;