import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SignIn from "./pages/sign_in.jsx";
import PatientDashboard from "./pages/patient_dashboard.jsx";

function App() {
  
return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/" replace />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/dashboard" element={<PatientDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


  
  

