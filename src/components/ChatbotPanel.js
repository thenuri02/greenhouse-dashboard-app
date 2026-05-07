import { useMemo, useState } from "react";

export default function ChatbotPanel({ data = [] }) {
  const [question, setQuestion] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [activeCategory, setActiveCategory] = useState("Frequently Asked");

  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hello farmer! Ask me simple questions like: Should I water the plants? Are my plants healthy? Is humidity too high? Is there disease risk? What should I do now?",
    },
  ]);

  const fields = {
    temperature: "temperature_C",
    humidity: "humidity_%",
    soil: "soil_moisture_%",
    moisture: "soil_moisture_%",
    ph: "soil_pH",
    rainfall: "rainfall_mm",
    sunlight: "sunlight_hours",
    light: "Greenhouse_Illuminance_lux",
    lux: "Greenhouse_Illuminance_lux",
    co2: "Greenhouse_CO2_ppm",
  };

  const filteredData = useMemo(() => {
    if (!startDate && !endDate) return data;

    return data.filter((row) => {
      const rowDate = new Date(row.harvest_date);
      const start = startDate ? new Date(startDate) : null;
      const end = endDate ? new Date(endDate) : null;

      if (start && rowDate < start) return false;
      if (end && rowDate > end) return false;

      return true;
    });
  }, [data, startDate, endDate]);

  const extractDateFromQuestion = (text) => {
    const slashDate = text.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (slashDate) {
      const month = slashDate[1].padStart(2, "0");
      const day = slashDate[2].padStart(2, "0");
      const year = slashDate[3];
      return `${year}-${month}-${day}`;
    }

    const dashDate = text.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (dashDate) {
      const year = dashDate[1];
      const month = dashDate[2].padStart(2, "0");
      const day = dashDate[3].padStart(2, "0");
      return `${year}-${month}-${day}`;
    }

    return null;
  };

  const getRowDate = (row) => {
    const d = new Date(row.harvest_date);
    if (isNaN(d)) return "";
    return d.toISOString().split("T")[0];
  };

  const getDataForQuestion = (input) => {
    const typedDate = extractDateFromQuestion(input);

    if (!typedDate) return filteredData;

    return data.filter((row) => getRowDate(row) === typedDate);
  };

  const dateText = () => {
    if (startDate && endDate) return `from ${startDate} to ${endDate}`;
    if (startDate) return `from ${startDate}`;
    if (endDate) return `until ${endDate}`;
    return "in the full dataset";
  };

  const questionDateText = (input) => {
    const typedDate = extractDateFromQuestion(input);
    if (typedDate) return `on ${typedDate}`;
    return dateText();
  };

  const getValues = (field, selectedData) =>
    selectedData.map((row) => Number(row[field])).filter((v) => !isNaN(v));

  const avg = (field, selectedData) => {
    const values = getValues(field, selectedData);
    if (!values.length) return null;
    return values.reduce((a, b) => a + b, 0) / values.length;
  };

  const max = (field, selectedData) => {
    const values = getValues(field, selectedData);
    return values.length ? Math.max(...values) : null;
  };

  const min = (field, selectedData) => {
    const values = getValues(field, selectedData);
    return values.length ? Math.min(...values) : null;
  };

  const mostCommon = (field, selectedData) => {
    const counts = {};

    selectedData.forEach((row) => {
      const value = row[field];
      if (value) counts[value] = (counts[value] || 0) + 1;
    });

    let result = null;
    let highest = 0;

    Object.entries(counts).forEach(([key, value]) => {
      if (value > highest) {
        result = key;
        highest = value;
      }
    });

    return result || "not available";
  };

  const countByValue = (field, selectedData) => {
    const counts = {};

    selectedData.forEach((row) => {
      const value = row[field];
      if (value) counts[value] = (counts[value] || 0) + 1;
    });

    const result = Object.entries(counts)
      .map(([key, value]) => `${key}: ${value}`)
      .join(", ");

    return result || "not available";
  };

  const getUnit = (field) => {
    if (field === "temperature_C") return "°C";
    if (field === "humidity_%") return "%";
    if (field === "soil_moisture_%") return "%";
    if (field === "rainfall_mm") return " mm";
    if (field === "sunlight_hours") return " hours";
    if (field === "Greenhouse_CO2_ppm") return " ppm";
    if (field === "Greenhouse_Illuminance_lux") return " lux";
    return "";
  };

  const getMetricName = (q) => {
    return Object.keys(fields).find((key) => q.includes(key));
  };

  const getStatus = (type, value) => {
    if (value === null || value === undefined || isNaN(value)) return "not available";

    if (type === "temperature") {
      if (value < 18) return "low";
      if (value > 30) return "high";
      return "suitable";
    }

    if (type === "humidity") {
      if (value < 50) return "low";
      if (value > 80) return "high";
      return "suitable";
    }

    if (type === "soil") {
      if (value < 25) return "low";
      if (value > 40) return "high";
      return "suitable";
    }

    if (type === "ph") {
      if (value < 6) return "acidic";
      if (value > 7.2) return "alkaline";
      return "suitable";
    }

    if (type === "co2") {
      if (value < 400) return "low";
      if (value > 1200) return "high";
      return "acceptable";
    }

    if (type === "light") {
      if (value < 1000) return "low";
      if (value > 15000) return "very high";
      return "suitable";
    }

    return "available";
  };

  const environmentalSummary = (selectedData, text) => {
    const temp = avg("temperature_C", selectedData);
    const humidity = avg("humidity_%", selectedData);
    const soil = avg("soil_moisture_%", selectedData);
    const ph = avg("soil_pH", selectedData);
    const co2 = avg("Greenhouse_CO2_ppm", selectedData);
    const light = avg("Greenhouse_Illuminance_lux", selectedData);
    const rain = avg("rainfall_mm", selectedData);
    const sunlight = avg("sunlight_hours", selectedData);

    return `Greenhouse condition summary ${text}: temperature is ${temp?.toFixed(
      2
    )}°C (${getStatus("temperature", temp)}), humidity is ${humidity?.toFixed(
      2
    )}% (${getStatus("humidity", humidity)}), soil moisture is ${soil?.toFixed(
      2
    )}% (${getStatus("soil", soil)}), soil pH is ${ph?.toFixed(
      2
    )} (${getStatus("ph", ph)}), CO2 is ${co2?.toFixed(
      2
    )} ppm (${getStatus("co2", co2)}), light is ${light?.toFixed(
      2
    )} lux (${getStatus("light", light)}), rainfall is ${rain?.toFixed(
      2
    )} mm, and sunlight is ${sunlight?.toFixed(2)} hours.`;
  };

  const conditionChanges = (selectedData, text) => {
    if (selectedData.length < 2) {
      return "At least two records are needed to compare condition changes.";
    }

    const sorted = [...selectedData].sort(
      (a, b) => new Date(a.harvest_date) - new Date(b.harvest_date)
    );

    const first = sorted[0];
    const last = sorted[sorted.length - 1];

    const explainChange = (field, label, unit) => {
      const change = Number(last[field]) - Number(first[field]);
      if (isNaN(change)) return `${label} change is not available`;
      if (change > 0) return `${label} increased by ${change.toFixed(2)}${unit}`;
      if (change < 0) return `${label} decreased by ${Math.abs(change).toFixed(2)}${unit}`;
      return `${label} did not change`;
    };

    return `Condition changes ${text}: ${explainChange(
      "temperature_C",
      "temperature",
      "°C"
    )}, ${explainChange("humidity_%", "humidity", "%")}, ${explainChange(
      "soil_moisture_%",
      "soil moisture",
      "%"
    )}, ${explainChange("soil_pH", "soil pH", "")}, ${explainChange(
      "Greenhouse_CO2_ppm",
      "CO2",
      " ppm"
    )}, and ${explainChange(
      "Greenhouse_Illuminance_lux",
      "light",
      " lux"
    )}.`;
  };

  const farmerRecommendation = (selectedData, text) => {
    const temp = avg("temperature_C", selectedData);
    const humidity = avg("humidity_%", selectedData);
    const soil = avg("soil_moisture_%", selectedData);
    const ph = avg("soil_pH", selectedData);
    const co2 = avg("Greenhouse_CO2_ppm", selectedData);
    const light = avg("Greenhouse_Illuminance_lux", selectedData);

    const tips = [];

    if (soil < 25) tips.push("soil is dry, so check irrigation and water the plants if needed");
    if (soil > 40) tips.push("soil moisture is high, so avoid overwatering and check drainage");
    if (temp > 30) tips.push("temperature is high, so improve ventilation, shading, or cooling");
    if (temp < 18) tips.push("temperature is low, so protect plants from cold stress");
    if (humidity > 80) tips.push("humidity is high, so improve airflow to reduce fungal disease risk");
    if (humidity < 50) tips.push("humidity is low, so monitor plant water stress");
    if (ph < 6) tips.push("soil pH is acidic, so check soil treatment");
    if (ph > 7.2) tips.push("soil pH is alkaline, so check nutrient availability");
    if (co2 > 1200) tips.push("CO2 is high, so check ventilation");
    if (light < 1000) tips.push("light is low, so check sunlight or artificial lighting");

    if (!tips.length) {
      return `The greenhouse condition ${text} looks generally suitable. Continue monitoring temperature, humidity, soil moisture, light, CO2, and disease status.`;
    }

    return `Recommended action ${text}: ${tips.join(". ")}.`;
  };

  const plantRiskAnswer = (selectedData, text) => {
    const temp = avg("temperature_C", selectedData);
    const humidity = avg("humidity_%", selectedData);
    const soil = avg("soil_moisture_%", selectedData);
    const ph = avg("soil_pH", selectedData);
    const light = avg("Greenhouse_Illuminance_lux", selectedData);

    const risks = [];

    if (soil < 25) risks.push("water stress because soil moisture is low");
    if (soil > 40) risks.push("root problems because soil moisture is high");
    if (temp > 30) risks.push("heat stress because temperature is high");
    if (temp < 18) risks.push("cold stress because temperature is low");
    if (humidity > 80) risks.push("fungal disease risk because humidity is high");
    if (ph < 6 || ph > 7.2) risks.push("nutrient problems because soil pH is not suitable");
    if (light < 1000) risks.push("slow growth because light is low");

    if (!risks.length) {
      return `No major plant risk is detected ${text}. Keep checking the dashboard daily.`;
    }

    return `Possible plant risks ${text}: ${risks.join(", ")}.`;
  };

  const irrigationAnswer = (selectedData, text) => {
    const soil = avg("soil_moisture_%", selectedData);
    const method = mostCommon("irrigation_type", selectedData);

    if (soil === null) return "Soil moisture data is not available.";

    if (soil < 25) {
      return `Yes, watering may be needed ${text}. Average soil moisture is ${soil.toFixed(
        2
      )}%, which is low. Common irrigation method: ${method}.`;
    }

    if (soil > 40) {
      return `No extra watering is recommended ${text}. Average soil moisture is ${soil.toFixed(
        2
      )}%, which is high. Avoid overwatering.`;
    }

    return `Soil moisture ${text} is ${soil.toFixed(
      2
    )}%, which looks suitable. Continue irrigation carefully without overwatering. Common irrigation method: ${method}.`;
  };

  const diseaseAnswer = (selectedData, text) => {
    const humidity = avg("humidity_%", selectedData);
    const disease = mostCommon("crop_disease_status", selectedData);

    if (humidity > 80) {
      return `Disease status ${text}: most common status is ${disease}. High humidity can increase fungal disease risk, so improve airflow and inspect leaves. Distribution: ${countByValue(
        "crop_disease_status",
        selectedData
      )}.`;
    }

    return `Disease status ${text}: most common status is ${disease}. Humidity is not extremely high, but farmers should still check leaves and crop health. Distribution: ${countByValue(
      "crop_disease_status",
      selectedData
    )}.`;
  };

  const metricAnswer = (q, selectedData, text) => {
    const metric = getMetricName(q);
    if (!metric) return null;

    const field = fields[metric];
    const unit = getUnit(field);
    const average = avg(field, selectedData);
    const highest = max(field, selectedData);
    const lowest = min(field, selectedData);

    if (average === null) return `${metric} data is not available ${text}.`;

    if (q.includes("highest") || q.includes("maximum") || q.includes("max")) {
      return `Highest ${metric} ${text} is ${highest.toFixed(2)}${unit}.`;
    }

    if (q.includes("lowest") || q.includes("minimum") || q.includes("min")) {
      return `Lowest ${metric} ${text} is ${lowest.toFixed(2)}${unit}.`;
    }

    if (q.includes("high") || q.includes("too high")) {
      return `Average ${metric} ${text} is ${average.toFixed(
        2
      )}${unit}. Status: ${getStatus(metric, average)}.`;
    }

    if (q.includes("low") || q.includes("too low")) {
      return `Average ${metric} ${text} is ${average.toFixed(
        2
      )}${unit}. Status: ${getStatus(metric, average)}.`;
    }

    return `Average ${metric} ${text} is ${average.toFixed(2)}${unit}.`;
  };

  // ── Chart explanation function ──────────────────────────────────────────────
  const explainChart = (q, selectedData, text) => {
    const chartStats = (field, name, unit, statusType) => {
      const average = avg(field, selectedData);
      const highest = max(field, selectedData);
      const lowest = min(field, selectedData);
      if (average === null) return `${name} chart data is not available.`;
      return (
        `The ${name} chart ${text} shows how ${name.toLowerCase()} changes across the greenhouse readings. ` +
        `Average ${name.toLowerCase()} is ${average.toFixed(2)}${unit}, highest value is ${highest.toFixed(2)}${unit}, and lowest value is ${lowest.toFixed(2)}${unit}. ` +
        `Current condition is ${getStatus(statusType, average)}. This chart helps farmers decide whether action is needed.`
      );
    };

    if (q.includes("temperature chart") || q.includes("temperature graph")) {
      return chartStats("temperature_C", "Temperature", "°C", "temperature");
    }

    if (q.includes("humidity chart") || q.includes("humidity graph")) {
      return chartStats("humidity_%", "Humidity", "%", "humidity");
    }

    if (
      q.includes("soil moisture chart") ||
      q.includes("soil chart") ||
      q.includes("soil moisture graph") ||
      q.includes("soil graph")
    ) {
      return chartStats("soil_moisture_%", "Soil Moisture", "%", "soil");
    }

    if (q.includes("light chart") || q.includes("light graph")) {
      return chartStats("Greenhouse_Illuminance_lux", "Light", " lux", "light");
    }

    if (q.includes("co2 chart") || q.includes("co2 graph")) {
      return chartStats("Greenhouse_CO2_ppm", "CO2", " ppm", "co2");
    }

    if (q.includes("crop chart") || q.includes("crop distribution")) {
      return (
        `The crop distribution chart ${text} shows how many records belong to each crop type. ` +
        `Crop distribution: ${countByValue("crop_type", selectedData)}. ` +
        `This helps farmers understand which crop has more monitored data in the greenhouse.`
      );
    }

    if (q.includes("irrigation chart") || q.includes("irrigation distribution")) {
      return (
        `The irrigation chart ${text} shows the usage count of each irrigation method. ` +
        `Irrigation distribution: ${countByValue("irrigation_type", selectedData)}. ` +
        `This helps farmers understand which irrigation method is mostly used.`
      );
    }

    if (
      q.includes("explain chart") ||
      q.includes("explain graph") ||
      q.includes("explain dashboard charts") ||
      q.includes("dashboard charts") ||
      q.includes("what charts")
    ) {
      return (
        `This dashboard contains charts for temperature, humidity, soil moisture, light, CO2, crop type, and irrigation type. ` +
        `Temperature and humidity show climate condition. Soil moisture helps decide watering. ` +
        `Light shows whether plants receive enough brightness. CO2 helps check ventilation. ` +
        `Crop and irrigation charts show distribution details.`
      );
    }

    return null;
  };

  const generateReply = (input) => {
    const q = input.toLowerCase();
    const selectedData = getDataForQuestion(input);
    const selectedDateText = questionDateText(input);

    if (!data || data.length === 0) {
      return "Dataset is still loading. Please try again in a few seconds.";
    }

    if (!selectedData.length) {
      return "No records found for that selected date or date range. Please check the date and try again.";
    }

    if (q.includes("hello") || q.includes("hi")) {
      return "Hello farmer! Ask me about watering, plant health, disease risk, temperature, humidity, soil moisture, CO2, light, rainfall, or what action to take.";
    }

    if (
      q.includes("what should") ||
      q.includes("do now") ||
      q.includes("recommend") ||
      q.includes("advice") ||
      q.includes("action") ||
      q.includes("main problem")
    ) {
      return farmerRecommendation(selectedData, selectedDateText);
    }

    if (
      q.includes("water") ||
      q.includes("watering") ||
      q.includes("irrigate") ||
      q.includes("overwatering") ||
      q.includes("soil too dry")
    ) {
      return irrigationAnswer(selectedData, selectedDateText);
    }

    if (
      q.includes("healthy") ||
      q.includes("risk") ||
      q.includes("plant health") ||
      q.includes("bad for plant") ||
      q.includes("safe for plant") ||
      q.includes("danger")
    ) {
      return plantRiskAnswer(selectedData, selectedDateText);
    }

    if (
      q.includes("disease") ||
      q.includes("fungus") ||
      q.includes("fungal") ||
      q.includes("leaf")
    ) {
      return diseaseAnswer(selectedData, selectedDateText);
    }

    if (
      q.includes("summary") ||
      q.includes("condition") ||
      q.includes("greenhouse condition") ||
      q.includes("good")
    ) {
      return environmentalSummary(selectedData, selectedDateText);
    }

    // Chart explanation — checked before conditionChanges to avoid false matches
    const chartReply = explainChart(q, selectedData, selectedDateText);
    if (chartReply) return chartReply;

    if (
      q.includes("change") ||
      q.includes("changed") ||
      q.includes("trend") ||
      q.includes("compare") ||
      q.includes("increase") ||
      q.includes("decrease")
    ) {
      return conditionChanges(selectedData, selectedDateText);
    }

    const metricReply = metricAnswer(q, selectedData, selectedDateText);
    if (metricReply) return metricReply;

    if (q.includes("crop")) {
      return `Crop information ${selectedDateText}: most common crop is ${mostCommon(
        "crop_type",
        selectedData
      )}. Crop distribution: ${countByValue("crop_type", selectedData)}.`;
    }

    if (q.includes("irrigation method") || q.includes("method")) {
      return `Irrigation information ${selectedDateText}: most common irrigation method is ${mostCommon(
        "irrigation_type",
        selectedData
      )}. Distribution: ${countByValue("irrigation_type", selectedData)}.`;
    }

    if (q.includes("dashboard") || q.includes("use this system")) {
      return "This dashboard helps farmers check plant conditions, understand risks early, and make decisions about watering, ventilation, lighting, and disease control.";
    }

    if (q.includes("records") || q.includes("data")) {
      return `There are ${selectedData.length} records available ${selectedDateText}.`;
    }

    if (q.includes("questions") || q.includes("what can i ask")) {
      return "You can ask: Should I water the plants? Are my plants healthy? Is humidity too high? Is soil moisture low? Is there disease risk? Is light enough? Is CO2 high? What should I do now? What changed between selected dates? Explain the temperature chart?";
    }

    return "I can help with farmer questions about watering, plant health, disease risk, temperature, humidity, soil moisture, soil pH, CO2, light, rainfall, crops, irrigation, condition changes, chart explanations, and recommendations.";
  };

  const askQuestion = (text) => {
    const userMessage = { role: "user", text };
    const botMessage = { role: "bot", text: generateReply(text) };
    setMessages((prev) => [...prev, userMessage, botMessage]);
  };

  const sendMessage = () => {
    if (!question.trim()) return;
    askQuestion(question);
    setQuestion("");
  };

  const questionGroups = {
    "Frequently Asked": [
      "What should I do now?",
      "Is my greenhouse condition good?",
      "Are my plants healthy?",
      "Should I water the plants?",
      "Is there any plant risk?",
      "What changed today?",
      "What is the main problem?",
      "Give me a simple recommendation",
    ],

    "Watering / Soil": [
      "Should I water the plants?",
      "Is soil moisture low?",
      "Is soil moisture high?",
      "Am I overwatering?",
      "Is the soil too dry?",
      "Is the soil suitable for plants?",
      "What is the average soil moisture?",
      "What is the lowest soil moisture?",
      "What should I do if soil moisture is low?",
      "What should I do if soil moisture is high?",
    ],

    Temperature: [
      "Is temperature suitable for plants?",
      "Is temperature too high?",
      "Is temperature too low?",
      "Can high temperature damage plants?",
      "Can low temperature affect plant growth?",
      "What is the average temperature?",
      "What is the highest temperature?",
      "What is the lowest temperature?",
      "What should I do if temperature is high?",
      "What should I do if temperature is low?",
    ],

    "Humidity / Disease": [
      "Is humidity suitable?",
      "Is humidity too high?",
      "Is humidity too low?",
      "Can high humidity cause disease?",
      "Is there fungal disease risk?",
      "Should I improve airflow?",
      "What is the disease status?",
      "Are my plants at disease risk?",
      "What should I do if humidity is high?",
      "What should I do to prevent plant disease?",
    ],

    "Light / Sunlight": [
      "Is light enough for plants?",
      "Is light too low?",
      "Is light too high?",
      "Can low light slow plant growth?",
      "What is the average light level?",
      "What is the average sunlight?",
      "Do plants need more sunlight?",
      "Should I use artificial lighting?",
      "What should I do if light is low?",
    ],

    "CO2 / Ventilation": [
      "Is CO2 level safe?",
      "Is CO2 too high?",
      "Is CO2 too low?",
      "Does my greenhouse need ventilation?",
      "Should I open ventilation?",
      "Can high CO2 affect plants?",
      "What is the average CO2 level?",
      "What is the highest CO2 level?",
      "What should I do if CO2 is high?",
    ],

    "Soil pH": [
      "Is soil pH suitable?",
      "Is soil too acidic?",
      "Is soil too alkaline?",
      "Can wrong pH affect plant growth?",
      "What is the average soil pH?",
      "What should I do if pH is low?",
      "What should I do if pH is high?",
    ],

    "Rainfall / Weather": [
      "What is the average rainfall?",
      "Is rainfall high?",
      "Is rainfall low?",
      "Can rainfall affect irrigation?",
      "Should I reduce watering after rainfall?",
      "Does the weather affect plant growth?",
    ],

    "Crop Information": [
      "What crop is grown most?",
      "What is the crop distribution?",
      "What irrigation method is used?",
      "What is the disease distribution?",
      "How many records are available?",
      "What crop condition is shown in the data?",
    ],

    "Chart Explanations": [
      "Explain the temperature chart",
      "Explain the humidity chart",
      "Explain the soil moisture chart",
      "Explain the light chart",
      "Explain the CO2 chart",
      "Explain the crop distribution chart",
      "Explain the irrigation chart",
      "Explain dashboard charts",
      "What does the soil moisture graph mean?",
      "What does the CO2 graph tell farmers?",
    ],

    "Date Based Questions": [
      "What is the condition today?",
      "What changed between selected dates?",
      "Did temperature increase?",
      "Did humidity increase?",
      "Did soil moisture decrease?",
      "Did CO2 increase?",
      "Did light decrease?",
      "Compare greenhouse conditions",
      "Give summary for selected dates",
    ],

    "Dashboard Help": [
      "How can I use this dashboard?",
      "What does this dashboard show?",
      "How does this help farmers?",
      "What values should I check first?",
      "How do I know if plants are in danger?",
      "What should I monitor daily?",
      "Explain this dashboard simply",
    ],
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>Farmer Greenhouse Assistant</h2>
          <p style={styles.subtitle}>
            Ask simple plant and greenhouse questions. Select dates or type a date like 06/24/2024.
          </p>
        </div>

        <div style={styles.statusCard}>
          <span style={styles.statusNumber}>{filteredData.length}</span>
          <span style={styles.statusText}>Records</span>
        </div>
      </div>

      <div style={styles.dateBox}>
        <div>
          <label style={styles.label}>Start Date</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            style={styles.dateInput}
          />
        </div>

        <div>
          <label style={styles.label}>End Date</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            style={styles.dateInput}
          />
        </div>

        <button
          style={styles.clearBtn}
          onClick={() => {
            setStartDate("");
            setEndDate("");
          }}
        >
          Clear Dates
        </button>
      </div>

      <div style={styles.infoBox}>
        Showing data {dateText()}. Example: ask "average light in 06/24/2024".
      </div>

      <div style={styles.categoryTabs}>
        {Object.keys(questionGroups).map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            style={{
              ...styles.categoryBtn,
              ...(activeCategory === category ? styles.activeCategoryBtn : {}),
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <div style={styles.suggestions}>
        {questionGroups[activeCategory].map((item, index) => (
          <button
            key={index}
            style={styles.suggestionBtn}
            onClick={() => askQuestion(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div style={styles.chatBox}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              ...styles.message,
              alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
              backgroundColor: msg.role === "user" ? "#dcfce7" : "#f3f4f6",
              border:
                msg.role === "user" ? "1px solid #86efac" : "1px solid #e5e7eb",
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div style={styles.inputArea}>
        <input
          type="text"
          placeholder="Example: Should I water the plants?"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          style={styles.input}
        />

        <button onClick={sendMessage} style={styles.button}>
          Ask
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    marginTop: "24px",
    padding: "24px",
    background: "#ffffff",
    borderRadius: "22px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
    border: "1px solid #dcfce7",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    gap: "16px",
    alignItems: "center",
    marginBottom: "18px",
    flexWrap: "wrap",
  },
  title: {
    margin: 0,
    fontSize: "28px",
    fontWeight: "800",
    color: "#166534",
  },
  subtitle: {
    marginTop: "6px",
    color: "#4b5563",
    fontSize: "15px",
  },
  statusCard: {
    minWidth: "100px",
    padding: "12px 16px",
    borderRadius: "16px",
    background: "#f0fdf4",
    border: "1px solid #86efac",
    textAlign: "center",
  },
  statusNumber: {
    display: "block",
    color: "#166534",
    fontSize: "24px",
    fontWeight: "800",
  },
  statusText: {
    color: "#166534",
    fontSize: "13px",
    fontWeight: "600",
  },
  dateBox: {
    display: "flex",
    flexWrap: "wrap",
    gap: "14px",
    alignItems: "end",
    marginBottom: "12px",
  },
  label: {
    display: "block",
    marginBottom: "6px",
    fontSize: "14px",
    fontWeight: "700",
    color: "#166534",
  },
  dateInput: {
    padding: "11px 12px",
    borderRadius: "12px",
    border: "1px solid #86efac",
    fontSize: "14px",
    outline: "none",
  },
  clearBtn: {
    padding: "11px 15px",
    borderRadius: "12px",
    border: "1px solid #ef4444",
    background: "#fff",
    color: "#ef4444",
    fontWeight: "700",
    cursor: "pointer",
  },
  infoBox: {
    background: "#f0fdf4",
    border: "1px solid #bbf7d0",
    color: "#166534",
    padding: "12px 14px",
    borderRadius: "14px",
    fontWeight: "600",
    marginBottom: "16px",
  },
  categoryTabs: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginBottom: "14px",
  },
  categoryBtn: {
    padding: "9px 14px",
    borderRadius: "999px",
    border: "1px solid #d1d5db",
    background: "#ffffff",
    color: "#374151",
    cursor: "pointer",
    fontWeight: "700",
  },
  activeCategoryBtn: {
    background: "#166534",
    color: "#ffffff",
    border: "1px solid #166534",
  },
  suggestions: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginBottom: "16px",
  },
  suggestionBtn: {
    padding: "9px 13px",
    borderRadius: "18px",
    border: "1px solid #86efac",
    background: "#f0fdf4",
    color: "#166534",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "700",
  },
  chatBox: {
    height: "340px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    border: "1px solid #e5e7eb",
    borderRadius: "16px",
    padding: "16px",
    background: "#fafafa",
  },
  message: {
    maxWidth: "82%",
    padding: "13px 16px",
    borderRadius: "16px",
    fontSize: "15px",
    lineHeight: "1.6",
    color: "#111827",
  },
  inputArea: {
    display: "flex",
    gap: "12px",
    marginTop: "14px",
  },
  input: {
    flex: 1,
    padding: "13px 15px",
    borderRadius: "14px",
    border: "1px solid #166534",
    fontSize: "15px",
    outline: "none",
  },
  button: {
    padding: "13px 22px",
    border: "none",
    borderRadius: "14px",
    backgroundColor: "#166534",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "800",
    cursor: "pointer",
  },
};
