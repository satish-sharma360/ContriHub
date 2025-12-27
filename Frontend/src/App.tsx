import { AuthProvider } from "./context/AuthContext"
import { RepoProvider } from "./context/RepoContext"
import { ThemeProvider } from "./context/ThemeContext"
import AppRoutes from "./routes/AppRoutes"
import Navbar from "./components/Navbar"
import { BrowserRouter } from "react-router-dom"

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RepoProvider>
          <BrowserRouter>
            <Navbar />
            <AppRoutes />
          </BrowserRouter>
        </RepoProvider>
      </AuthProvider>
    </ThemeProvider>

  )
}

export default App
