import meioAmbiente from "../images/meioAmbiente.jpg";

export default function PageWrapper({ children }) {
  return (
    <div style={{
      backgroundImage: `url(${meioAmbiente})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      padding: "20px",
      paddingBottom: "80px",
      textAlign: "center",
    }}>
      {children}
    </div>
  );
}
