import { BrowserRouter, Routes, Route } from "react-router-dom";
import Overview from "./pages/Overview";
import Analytics from "./pages/Analytics";
import Alerts from "./pages/Alerts";
import DataLogs from "./pages/DataLogs";
import ChatbotPanel from "./components/ChatbotPanel";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/datalogs" element={<DataLogs />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;