import { createBrowserRouter } from "react-router";
import "./App.css";
import Home from "./component/Home/Home.jsx";
import Blog from "./component/Blog/Blog.jsx";
import NotFoundError from "./component/NotFoundError/NotFoundError.jsx";
import { RouterProvider } from "react-router";
import Layout from "./component/Layout/Layout.jsx";
import BlogDetails from "./component/BlogDetails/BlogDetails.jsx";

const router = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "home",
        element: <Home />,
      },
      {
        path: "blog",
        element: <Blog />,
      },
      {
        path: "blog/:slug",
        element: <BlogDetails />,
      },
      {
        path: "*",
        element: <NotFoundError />,
      },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
