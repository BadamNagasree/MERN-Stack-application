import User from './getUser/User';
import './App.css';
import Adduser from './getUser/Adduser';
import { createBrowserRouter, RouterProvider } from "react-router-dom";

function App() {
  const router = createBrowserRouter([  // ✅ Fixed: proper variable name & syntax
    {
      path: "/",                       // ✅ Fixed: proper object syntax
      element: <User />,
    },
    {
      path: "/add",                    // ✅ Fixed: proper object syntax
      element: <Adduser />,
    }
  ]);

  return (
    <div className='App'>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
