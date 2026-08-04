import { Route, Routes } from "react-router-dom";
import { Header } from "./components/Header";
import { HomePage } from "./pages/HomePage";
import { SessionDetailPage } from "./pages/SessionDetailPage";
import { GuidePage } from "./pages/GuidePage";

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sessions/:sessionId" element={<SessionDetailPage />} />
        <Route path="/guide" element={<GuidePage />} />
      </Routes>
    </div>
  );
}

export default App;
