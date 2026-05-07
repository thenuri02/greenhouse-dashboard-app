import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import useGreenhouseData from "../hooks/useGreenhouseData";

import SummaryCards from "../components/SummaryCards";
import TemperatureChart from "../components/TemperatureChart";
import SoilMoistureChart from "../components/SoilMoistureChart";
import LightChart from "../components/LightChart";
import CO2Chart from "../components/CO2Chart";
import InsightsPanel from "../components/InsightsPanel";

import "../styles/dashboard.css";
import ChatbotPanel from "../components/ChatbotPanel";

function Overview() {
  const { data, current } = useGreenhouseData();
  const navigate = useNavigate();

  const latest = current;

  // Keep this only for summary/insights if needed
  const recentData = [...data]
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
    .slice(-20);

  const lastUpdatedText = latest?.timestamp || "No update yet";

  const isLive =
    latest?.timestamp &&
    Date.now() - new Date(latest.timestamp).getTime() <= 30000;

  let airStatus = null;

  if (latest) {
    const gas = Number(latest.gas_ppm || 0);

    if (gas < 800) {
      airStatus = {
        label: "Good",
        bg: "#e8f5e9",
        color: "#2e7d32",
      };
    } else if (gas < 1200) {
      airStatus = {
        label: "Moderate",
        bg: "#fff8e1",
        color: "#f9a825",
      };
    } else {
      airStatus = {
        label: "Poor",
        bg: "#ffebee",
        color: "#c62828",
      };
    }
  }

  return (
    <Layout title="Smart Greenhouse Monitor" status={airStatus}>
      <div className="dashboard-container">
        <button
          onClick={() => navigate("/analytics")}
          style={{
            padding: "10px 18px",
            backgroundColor: "#2f5d31",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            marginBottom: "20px",
            fontWeight: "bold",
          }}
        >
          View Detailed Analytics →
        </button>

        <div
          style={{
            marginBottom: "15px",
            padding: "10px 14px",
            borderRadius: "8px",
            backgroundColor: isLive ? "#e8f5e9" : "#fff4d6",
            color: isLive ? "#2e7d32" : "#8a6d00",
            fontWeight: "bold",
          }}
        >
          Status:{" "}
          {isLive
            ? "Live data receiving 🔴"
            : "Not live 🔘 / showing last saved data ⚠️"}
          <br />
          Last updated: {lastUpdatedText}
        </div>

        {latest ? (
          <>
            <p style={{ marginBottom: "15px", fontWeight: "bold" }}>
              Showing current sensor values and selectable graph history
            </p>

            <SummaryCards data={[latest]} />

            <div className="card-grid">
              <div className="card">
                {/* Pass FULL data so chart filters can work */}
                <TemperatureChart data={data} />
              </div>

              <div className="card">
                <SoilMoistureChart data={data} />
              </div>

              <div className="card">
                <LightChart data={data} />
              </div>

              <div className="card">
                <CO2Chart data={data} />
              </div>

              <div className="card">
                <InsightsPanel data={data} />
              </div>
            </div>
          </>
        ) : (
          <p style={{ fontWeight: "bold" }}>No data available.</p>
        )}

        <ChatbotPanel data={data} />
      </div>
    </Layout>
  );
}

export default Overview;