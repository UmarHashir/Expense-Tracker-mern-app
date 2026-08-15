import axios from "axios";
import toast from "react-hot-toast";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});


// ------------------------------------
// REQUEST INTERCEPTOR
// ------------------------------------

API.interceptors.request.use(
  (config) => {

    const token =
      localStorage.getItem("token");

    if (token) {

      config.headers.Authorization =
        `Bearer ${token}`;

    }

    return config;

  },

  (error) =>
    Promise.reject(error)
);


// ------------------------------------
// RESPONSE INTERCEPTOR
// ------------------------------------

API.interceptors.response.use(

  (response) =>
    response,

  (error) => {

    if (!error.response) {

      toast.error(
        "Network Error"
      );

      return Promise.reject(
        error
      );

    }


    const {
      status,
      data,
      config,
    } = error.response;


    switch (status) {

      case 400:

        toast.error(
          data?.message ||
          "Bad Request"
        );

        break;


      case 401:

        /*
          IMPORTANT:

          Don't automatically remove the
          token here.

          AuthContext is responsible for
          deciding whether the session is
          actually invalid.
        */

        if (
          !config?.url?.includes(
            "/auth/me"
          )
        ) {

          toast.error(
            data?.message ||
            "Session expired"
          );

        }

        break;


      case 403:

        toast.error(
          "Access Denied"
        );

        break;


      case 404:

        toast.error(
          data?.message ||
          "Not Found"
        );

        break;


      case 500:

        toast.error(
          "Internal Server Error"
        );

        break;


      default:

        toast.error(
          data?.message ||
          "Something went wrong"
        );

    }


    return Promise.reject(
      error
    );

  }

);


export default API;