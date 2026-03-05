import { Routes, Route, Navigate, Link } from "react-router-dom";
import {
  SignIn,
  SignUp,
  UserButton,
  SignedIn,
  SignedOut,
} from "@clerk/clerk-react";

//function that will protect our route

function ProtectedRoute({ children }) {
  return (
    <>
      <SignedIn>{children}</SignedIn>
      <SignedOut>
        <Navigate to="/sign-in" replace />
      </SignedOut>
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-gray-600 p-4">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/sign-in"
          element={
            <div className="flex items-center justify-center min-h-screen">
              <SignIn
                routing="path"
                path="/sign-in"
                afterSignInUrl="/dashboard"
              />
            </div>
          }
        />
        <Route
          path="/sign-up"
          element={
            <div className="flex items-center justify-center min-h-screen">
              <SignUp
                routing="path"
                path="/sign-up"
                afterSignUpUrl="/dashboard"
              />
            </div>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

function Home() {
  return (
    <div className="text-center mt-10">
      <h1 className="text-3xl font-bold text-white">
        Welcome to Clerk Auth in React
      </h1>
      <div className="mt-4 space-x-4">
        <Link
          to="/sign-in"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Sign In
        </Link>
        <Link
          to="/sign-up"
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          Sign Up
        </Link>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="text-center mt-10">
      <h2 className="text-2xl font-semibold text-white">Dashboard</h2>
      <p className="text-gray-800 mt-2">You're Signed In</p>
      <div className="mt-4">
        <UserButton afterSignOutUrl="/" />
      </div>
    </div>
  );
}
