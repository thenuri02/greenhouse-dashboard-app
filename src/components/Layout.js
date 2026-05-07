import { Link, useLocation } from "react-router-dom";

function Layout({ title, children, status }) {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Overview" },
    { path: "/analytics", label: "Analytics" },
    { path: "/alerts", label: "Alerts" },
    { path: "/datalogs", label: "Data Logs" },
  ];

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#e5e5e5",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: "240px",
          backgroundColor: "#2f5d31",
          color: "white",
          padding: "24px 18px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <div style={{ fontSize: "42px", marginBottom: "10px" }}>🌿</div>
          <h2 style={{ margin: 0, fontSize: "22px" }}>GoGreenGoSmart</h2>
          <p style={{ margin: "8px 0 0 0", fontSize: "13px", opacity: 0.9 }}>
            Smart Greenhouse Dashboard
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  textDecoration: "none",
                  color: "white",
                  padding: "14px 16px",
                  borderRadius: "12px",
                  textAlign: "center",
                  fontWeight: "bold",
                  backgroundColor: isActive ? "#8bc34a" : "#4b8f46",
                  boxShadow: isActive
                    ? "0 4px 10px rgba(0,0,0,0.2)"
                    : "none",
                  transition: "0.2s",
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "28px" }}>
        {/* Top Header */}
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "16px",
            padding: "20px 24px",
            marginBottom: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          {/* Title */}
          <div>
            <h1 style={{ margin: 0, color: "#2f5d31", fontSize: "30px" }}>
              {title}
            </h1>
            <p style={{ margin: "6px 0 0 0", color: "#666" }}>
              Monitor greenhouse conditions and make better decisions
            </p>
          </div>

          {/* Right Side */}
          <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
            
            {/* Air Quality Status */}
            {/* {status && (
              <div
                style={{
                  padding: "10px 16px",
                  borderRadius: "10px",
                  backgroundColor: status.bg,
                  color: status.color,
                  fontWeight: "bold",
                  minWidth: "150px",
                  textAlign: "center",
                }}
              >
                🌬️ Air Quality: {status.label}
              </div>
            )} */}

            {/* LIVE Badge */}
            {/* <div
              style={{
                backgroundColor: "#ffeaea",
                color: "#c62828",
                padding: "10px 16px",
                borderRadius: "999px",
                fontWeight: "bold",
                fontSize: "14px",
              }}
            >
              🔴 LIVE
            </div> */}
          </div>
        </div>

        {/* Page Content */}
        {children}
      </div>
    </div>
  );
}

export default Layout;