import { useMediaQuery } from "react-responsive";

export default function Div({ children }) {
  const isMobile = useMediaQuery({ maxWidth: 767 });

  const style = {
    maxWidth: isMobile ? "90%" : "800px",
    margin: "20px auto",
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    padding: isMobile ? "15px" : "20px",
    borderRadius: "10px",
  };

  return <div style={style}>{children}</div>;
}
