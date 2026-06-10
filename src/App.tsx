import { Navigate, Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { HomeVariation } from "./pages/HomeVariation";
import { HomeBenefit } from "./pages/HomeBenefit";
import { HomeVariation2 } from "./pages/HomeVariation2";
import { HomeVariation3 } from "./pages/HomeVariation3";

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<Home />} />
      <Route path="/home-variation" element={<HomeVariation />} />
      <Route path="/home-benefit" element={<HomeBenefit />} />
      <Route path="/homevariation2" element={<HomeVariation2 />} />
      <Route path="/homevariation3" element={<HomeVariation3 />} />
    </Routes>
  );
}
