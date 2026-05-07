import "../styles/dashboard.css";

function SummaryCards({ data }) {
  const latest = data[data.length - 1];
  if (!latest) return null;

  const temperature = Number(latest.temperature_C || 0).toFixed(1);
  const humidity = Number(latest["humidity_%"] || 0).toFixed(1);

  const soilPercent = (
    100 - (Number(latest.soil_moisture_raw || 0) / 4095) * 100
  ).toFixed(1);

  const light = Number(latest.light_lux || 0).toFixed(1);
  const wateringDecision =
    latest.watering_decision || latest.irrigation_type || "N/A";

  const co2Value = Number(latest.gas_ppm || 0);
const co2 = co2Value.toFixed(0);

let airLabel = "Moderate";
let airColor = "#a5d6a7";

if (co2Value >= 800 && co2Value < 1200) {
  airLabel = "Good";
  airColor = "#ffe082";
} else if (co2Value >= 1200) {
  airLabel = "Poor";
  airColor = "#ef9a9a";
}

  const cardStyle = {
    background: "#e0e0e0",
    padding: "18px",
    borderRadius: "12px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.15)",
    display: "flex",
    alignItems: "center",
    gap: "15px",
  };

  const iconCircle = (bg) => ({
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    background: bg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
  });

  const labelStyle = {
    margin: 0,
    fontSize: "14px",
    color: "#555",
  };

  const valueStyle = {
    margin: 0,
    fontSize: "24px",
    fontWeight: "bold",
    color: "#333",
  };

  const smallTextStyle = {
    margin: 0,
    fontSize: "13px",
    color: "#555",
  };

  return (
    <div
      className="summary-grid"
      style={{
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
      }}
    >
      <div style={cardStyle}>
        <div style={iconCircle("#a5d6a7")}>🌡️</div>
        <div>
          <p style={labelStyle}>Temperature</p>
          <p style={valueStyle}>{temperature}°C</p>
        </div>
      </div>

      <div style={cardStyle}>
        <div style={iconCircle("#90caf9")}>💧</div>
        <div>
          <p style={labelStyle}>Humidity</p>
          <p style={valueStyle}>{humidity}%</p>
        </div>
      </div>

      <div style={cardStyle}>
        <div style={iconCircle("#a5d6a7")}>🌱</div>
        <div>
          <p style={labelStyle}>Soil Moisture</p>
          <p style={valueStyle}>{soilPercent}%</p>
        </div>
      </div>

      <div style={cardStyle}>
        <div style={iconCircle("#ffe082")}>☀️</div>
        <div>
          <p style={labelStyle}>Light Intensity</p>
          <p style={valueStyle}>{light} Lux</p>
        </div>
      </div>

      <div style={cardStyle}>
        <div style={iconCircle("#ce93d8")}>🚿</div>
        <div>
          <p style={labelStyle}>Irrigation Decision</p>
          <p style={valueStyle}>{wateringDecision}</p>
        </div>
      </div>

      <div style={cardStyle}>
        <div style={iconCircle(airColor)}>🌬️</div>
        <div>
          <p style={labelStyle}>Air Quality</p>
          <p style={valueStyle}>{co2} ppm</p>
          <p style={smallTextStyle}>{airLabel}</p>
        </div>
      </div>
    </div>
  );
}

export default SummaryCards;