import React from 'react';
import { createBrowserRouter, RouterProvider} from "react-router-dom";
import Login from '../Login/Login';
import HomeContainer from '../../Container/Home';
const Body = () => {
    
    const appRouter = createBrowserRouter([
        {
            path: "/",
            element: <Login />
        },
        {
            path: "/Home",
            element: <HomeContainer />
        }
    ])
    return (
        <div>
            <RouterProvider router={appRouter} />
        </div>
    )
}

export default Body