import React, {
  useEffect,
  useState
} from "react";

import {
  Navigate
} from "react-router-dom";

import {
  auth,
  db
} from "./FirebaseConfig";

import {
  doc,
  getDoc
} from "firebase/firestore";

function AdminRoute({

  children
}) {

  const [loading, setLoading] =
    useState(true);

  const [isAdmin, setIsAdmin] =
    useState(false);

  useEffect(() => {

    const checkAdmin = async () => {

      const user =
        auth.currentUser;

      if (!user) {

        setLoading(false);

        return;
      }

      const snap = await getDoc(

        doc(
          db,
          "users",
          user.uid
        )
      );

      if (
        snap.exists() &&
        snap.data().role === "admin"
      ) {

        setIsAdmin(true);
      }

      setLoading(false);
    };

    checkAdmin();

  }, []);

  if (loading) {

    return <h2>Loading...</h2>;
  }

  return isAdmin

    ? children

    : <Navigate to="/" />;
}

export default AdminRoute;