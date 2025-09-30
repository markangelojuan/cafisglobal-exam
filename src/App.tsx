import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Layout from "./components/Layout";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
        </Route>
      </Routes>

      {/* Toast for notif */}
      <ToastContainer 
        position="top-right" 
        autoClose={5000} 
        closeOnClick 
      />
    </>
  );
}

export default App;
