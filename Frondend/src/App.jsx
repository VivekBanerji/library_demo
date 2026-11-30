import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import "./App.css";
import { Navbar } from "./components/Navbar";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Home } from "./pages/Home";
import { Signup } from "./pages/Signup";
import { Login } from "./pages/Login";
import { AdminBooks } from "./pages/AdminBooks";
import { StudentsBooks } from "./pages/StudentsBooks";

const RootLayout = () => (
  <>
    <Navbar />
    <Outlet />
  </>
);

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/signup", element: <Signup /> },
      { path: "/login", element: <Login /> },
      {
        element: <ProtectedRoute allowedRole="student" />,
        children: [{ path: "/students/books", element: <StudentsBooks /> }],
      },
      {
        element: <ProtectedRoute allowedRole="admin" />,
        children: [
          { path: "/admin/books", element: <AdminBooks /> },
        ],
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;