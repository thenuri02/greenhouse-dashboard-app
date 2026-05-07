function InsightsPanel({ data }) {
  const latest = data[data.length - 1];

  if (!latest) {
    return null;
  }

  const temperature = Number(latest.temperature_C);
  const humidity = Number(latest["humidity_%"]);
  const soilMoisture = Number(latest["soil_moisture_%"]);
  const light = Number(latest["Greenhouse_Illuminance_lux"]);
  const co2 = Number(latest["Greenhouse_CO2_ppm"]);

  const insights = [];

  if (soilMoisture < 40) {
    insights.push("⚠ Low soil moisture → Irrigation may be needed");
  }

  if (temperature > 30 && humidity < 50) {
    insights.push("⚠ High temperature + low humidity → Possible plant stress");
  }

  if (light < 200) {
    insights.push("⚠ Low light level → Reduced photosynthesis may happen");
  }

  if (co2 > 1000) {
    insights.push("⚠ High CO₂ level → Check greenhouse ventilation");
  }

  if (insights.length === 0) {
    insights.push("✅ Current greenhouse conditions look stable");
  }

  return (
    <div>
      <h3 style={{ color: "#6B1212", marginBottom: "10px" }}>Insights / Alerts</h3>
      <ul style={{ paddingLeft: "20px", margin: 0 }}>
        {insights.map((item, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default InsightsPanel;