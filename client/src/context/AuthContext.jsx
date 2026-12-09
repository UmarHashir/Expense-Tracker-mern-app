import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import {
  loginUser,
  registerUser,
  demoLoginUser,
  getCurrentUser,
} from "../api/authApi";


const AuthContext =
  createContext();


export const AuthProvider = ({
  children,
}) => {

  const [user, setUser] =
    useState(null);

  const [loading, setLoading] =
    useState(true);


  // --------------------------------
  // STORE SESSION (shared by login/register/demo)
  // --------------------------------

  const storeSession = (res) => {

    const token =
      res.data.token;

    const sessionUser =
      res.data.user;

    localStorage.setItem(
      "token",
      token
    );

    localStorage.setItem(
      "user",
      JSON.stringify(
        sessionUser
      )
    );

    setUser(
      sessionUser
    );

  };


  // --------------------------------
  // LOGIN
  // --------------------------------

  const login = async (data) => {

    const res =
      await loginUser(data);

    storeSession(res);

  };


  // --------------------------------
  // DEMO LOGIN (one-click, sample data)
  // --------------------------------

  const demoLogin = async () => {

    const res =
      await demoLoginUser();

    storeSession(res);

  };


  // --------------------------------
  // REGISTER
  // --------------------------------

  const register = async (data) => {

    const res =
      await registerUser(data);

    const token =
      res.data.token;

    const registeredUser =
      res.data.user;


    localStorage.setItem(
      "token",
      token
    );

    localStorage.setItem(
      "user",
      JSON.stringify(
        registeredUser
      )
    );


    setUser(
      registeredUser
    );

  };


  // --------------------------------
  // UPDATE USER
  // --------------------------------

  const updateUser = (
    userData
  ) => {

    setUser(
      userData
    );

    localStorage.setItem(
      "user",
      JSON.stringify(
        userData
      )
    );

  };


  // --------------------------------
  // LOGOUT
  // --------------------------------

  const logout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );

    setUser(null);

  };


  // --------------------------------
  // LOAD USER
  // --------------------------------

  const loadUser =
    async () => {

      const token =
        localStorage.getItem(
          "token"
        );

      const savedUser =
        localStorage.getItem(
          "user"
        );


      // No token = not logged in

      if (!token) {

        setUser(null);

        setLoading(false);

        return;

      }


      // --------------------------------
      // RESTORE CACHED USER
      // --------------------------------

      if (savedUser) {

        try {

          setUser(
            JSON.parse(
              savedUser
            )
          );

        } catch {

          localStorage.removeItem(
            "user"
          );

        }

      }


      // --------------------------------
      // VERIFY WITH BACKEND
      // --------------------------------

      try {

        const res =
          await getCurrentUser();

        const currentUser =
          res.data.user ||
          res.data.data;


        setUser(
          currentUser
        );


        localStorage.setItem(
          "user",
          JSON.stringify(
            currentUser
          )
        );


      } catch (error) {

        console.error(
          "Failed to restore authentication:",
          error
        );


        /*
          If backend explicitly says
          the token is invalid, remove it.
        */

        if (
          error.response?.status ===
          401
        ) {

          localStorage.removeItem(
            "token"
          );

          localStorage.removeItem(
            "user"
          );

          setUser(null);

        }

        /*
          For network/server errors,
          keep cached user/session.

          This prevents a temporary
          Render/network problem from
          kicking the user to Login.
        */

      } finally {

        setLoading(false);

      }

    };


  // --------------------------------
  // INITIAL LOAD
  // --------------------------------

  useEffect(() => {

    loadUser();

  }, []);


  return (

    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        demoLogin,
        logout,
        updateUser,
      }}
    >

      {children}

    </AuthContext.Provider>

  );

};


export const useAuth = () =>
  useContext(
    AuthContext
  );