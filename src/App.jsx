import { Route, Routes } from "react-router-dom";
import APage from "./APage";
import CameraPage from "./CameraPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<APage />} />
      <Route path="/camera" element={<CameraPage />} />
    </Routes>
  );
}

export default App;
