function Card({ title, value, icon, bgColor = "#fff", textColor = "#1e90ff" }) {
  return (
    <div style={{
      background: bgColor,
      padding: "25px",
      borderRadius: "12px",
      textAlign: "center",
      boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
      transition: "transform 0.2s, box-shadow 0.2s",
      cursor: "pointer",
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = "translateY(-6px)";
      e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "0 6px 18px rgba(0,0,0,0.1)";
    }}
    >
      <div style={{ fontSize: "32px", marginBottom: "12px" }}>{icon}</div>
      <h3 style={{ margin: "0 0 10px 0", color: "#1f2937", fontWeight: "600" }}>{title}</h3>
      <p style={{ fontSize: "22px", fontWeight: "700", color: textColor }}>{value}</p>
    </div>
  );
}

export default Card;
