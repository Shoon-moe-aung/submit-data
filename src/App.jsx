import { Routes, Route, Navigate } from "react-router-dom";
import SubmitData from "./components/SubmitData";

export default function App() {
  return (
    <Routes>
      {/* root */}
      <Route path="/" element={<SubmitData />} />

      {/* route path assigned (requirement) */}
      <Route path="/submit" element={<SubmitData />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}