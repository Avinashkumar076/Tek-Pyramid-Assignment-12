import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./task-1/context/AuthContext";
import ProtectedRoute from "./task-1/components/ProtectedRoute";
import Login from "./task-1/pages/Login";
import Register from "./task-1/pages/Register";
import Dashboard from "./task-1/pages/Dashboard";
import CardGrid from "./task-2/components/CardGrid";
import MainLayout from "./task-3/components/MainLayout";
// import MainLayout from "./task-4/components/MainLayout";



export default function App() {
  return (
    <>
      {/* Task 1 */}
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>

      {/* Task 2 */}
      {/* <CardGrid /> */}

      {/* Task 3 */}
      {/* <MainLayout /> */}

      {/* Task 4 */}
      {/* <MainLayout /> */}
    </>
  );
}
