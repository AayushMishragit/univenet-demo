import { createBrowserRouter } from "react-router";
import { Outlet } from "react-router";
import { AuthProvider } from "./AuthContext";
import { Navbar } from "./Navbar";
import { ProtectedRoute } from "./ProtectedRoute";
import LandingPage from "./pages/LandingPage";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import ExplorePage from "./pages/ExplorePage";
import AdminDashboard from "./pages/AdminDashboard";

// Root layout component
function RootLayout() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-900">
        <Navbar />
        <Outlet />
      </div>
    </AuthProvider>
  );
}

// 404 Not Found component
function NotFound() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-4">404</h1>
        <p className="text-xl text-gray-400 mb-8">Page not found</p>
        <a
          href="/"
          className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Go Home
        </a>
      </div>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: LandingPage,
      },
      {
        path: "home",
        Component: Home,
      },
      {
        path: "explore",
        Component: ExplorePage,
      },
      {
        path: "register",
        Component: Register,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "dashboard",
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "events",
        element: (
          <ProtectedRoute>
            <Events />
          </ProtectedRoute>
        ),
      },
      {
        path: "admin",
        element: (
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "*",
        Component: NotFound,
      },
    ],
  },
]);