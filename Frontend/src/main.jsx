import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import "./style.scss";
import { router } from "./app.routes.jsx"; 
import { AuthProvider } from "./features/auth/auth.context.jsx"; 
import { InterviewProvider } from "./features/interview/interview.context.jsx"; // Add this import!

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <AuthProvider>
            {/* Wrap the router in the InterviewProvider too! */}
            <InterviewProvider>
                <RouterProvider router={router} />
            </InterviewProvider>
        </AuthProvider>
    </React.StrictMode>
);