import { Routes, Route } from "react-router-dom"

function App() {
  return (
    <Routes>
      <Route path="/" element={<h1>Login Page</h1>} />
      <Route path="/dashboard" element={<h1>Dashboard</h1>} />
      <Route path="/upload" element={<h1>Upload</h1>} />
    </Routes>
  )
}

export default App