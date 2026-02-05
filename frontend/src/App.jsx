import { Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import PlantasPage from "./pages/PlantasPage";
import PlantaFormPage from "./pages/PlantaFormPage";

import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./layouts/MainLayout";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/plants" element={<PlantasPage />} />
        <Route path="/plants/new" element={<PlantaFormPage />} />
        <Route path="/plants/:id" element={<PlantaFormPage />} />
      </Route>
    </Routes>
  );
}
