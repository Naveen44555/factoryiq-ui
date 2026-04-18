import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Projects from "./pages/Projects";
import Production from "./pages/Production";
import SupplyChain from "./pages/SupplyChain";
import Quality from "./pages/Quality";
import Service from "./pages/Service";
import Documents from "./pages/Documents";
import Budget from "./pages/Budget";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>
      <div style={{ display: "flex", height: "100vh", backgroundColor: "#f7f6fa" }}>
        
        <Sidebar />
        
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          
          <Topbar />
          
          <div style={{ flex: 1, overflowY: "auto", padding: "30px 40px", boxSizing: "border-box" }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/production" element={<Production />} />
              <Route path="/quality" element={<Quality />} />
              <Route path="/supply" element={<SupplyChain />} />
              <Route path="/service" element={<Service />} />
              <Route path="/documents" element={<Documents />} />
              <Route path="/budget" element={<Budget />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </div>
        
        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;