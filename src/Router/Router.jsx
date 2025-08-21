import { createBrowserRouter } from "react-router-dom";
import Main from "../Layout/Main";
import Homepage from "../Pages/Homepage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main/>,
    children: [

      {
        path: "/",
        element: <Homepage/>
      }
    ]
  },
]);