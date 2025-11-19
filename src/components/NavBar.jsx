import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { MdAppRegistration } from "react-icons/md";
import { FcAbout } from "react-icons/fc";
import { IoIosContact } from "react-icons/io";
import { useMediaQuery } from "react-responsive";

export default function NavBar() {

  const isMobile = useMediaQuery({ maxWidth: 767 });

  const linkStyle = {
    margin: isMobile ? "10px" : "20px",
    padding: isMobile ? "8px 12px" : "10px 20px",
    borderRadius: "10px",
    textDecoration: "none",
    fontSize: isMobile ? "16px" : "18px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "black",
    color: "white",
    width: isMobile ? "80%" : "auto",
  };

  const navStyle = {
    margin: isMobile ? "20px 0" : "30px",
    textAlign: "center",
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    alignItems: "center",
    justifyContent: "center",
  };

  return (
    <nav style={navStyle}>
      <Link style={linkStyle} to="/">
        <FaHome style={{ marginRight: "8px" }} /> Home
      </Link>

      <Link style={linkStyle} to="/formulario">
        <MdAppRegistration style={{ marginRight: "8px" }} /> Inscrição
      </Link>

      <Link style={linkStyle} to="/sobre">
        <FcAbout style={{ marginRight: "8px" }} /> Sobre
      </Link>

      <Link style={linkStyle} to="/contato">
        <IoIosContact style={{ marginRight: "8px" }} /> Contato
      </Link>
    </nav>
  );
}
