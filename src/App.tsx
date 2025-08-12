import Signup from "./components/Auth/Signup"
import { AuthProvider } from "./contexts/AuthContext"
import { TaskProvider } from "./contexts/TaskContext"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Dashboard from "./components/Auth/Dashboard"
import Login from "./components/Auth/Login"
import PrivateRoute from "./components/Auth/PrivateRoute"
import ForgotPassword from "./components/Auth/ForgotPassword"
import Admin from "./components/Auth/Admin"

function App() {
  return (
    <div>
        <BrowserRouter>
          <AuthProvider>
            <TaskProvider>
              <Routes>
                <Route path="/" element={<PrivateRoute>{<Dashboard />}</PrivateRoute>} />
                <Route path="/admin" element={<PrivateRoute adminOnly={true}>{<Admin />}</PrivateRoute>} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/login" element={<Login />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
              </Routes>
            </TaskProvider>
          </AuthProvider>
        </BrowserRouter>
    </div>
  )
}

export default App
