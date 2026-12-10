import { BrowserRouter, Route, Routes, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Shared from "./pages/Shared";
import ResultCards from "./components/ResultCards";
import { MOCK_RESULT } from "./lib/mock";

// Preview the result UI without a backend: visit /demo
function Demo() {
  const navigate = useNavigate();
  return <ResultCards result={MOCK_RESULT} onTryAnother={() => navigate("/")} />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/p/:public_identifier" element={<Shared />} />
        <Route path="/demo" element={<Demo />} />
      </Routes>
    </BrowserRouter>
  );
}
