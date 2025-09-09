import { useNavigate } from "react-router-dom";
import { routes } from "../../navigation/routes";
import escomLogo from "../Images/ESCOM-Logo.jpg";
import dalLogo from "../Images/Dal-Logo.jpg";
import "../../universal_css.css"; // Import styles

const DashBoard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="dashBoard">
      <h1 className="db-title">Home Page</h1>
      <div className="db-buttons">
        <button
          className="db-button"
          onClick={() =>
            navigate(
              routes.find((route) => route.path === "/training-page")?.path || "/"
            )
          }
        >
          Training Page
        </button>
        <button className="db-button">Enter Data</button>
        <button
          className="db-button"
          onClick={() =>
            navigate(
              routes.find((route) => route.path === "/data-visualization")?.path ||
              "/"
            )
          }
        >
          View Data
        </button>
         <button
          className="db-button"
          onClick={() =>
            navigate(
              routes.find((route) => route.path === "/admin-page")?.path ||
              "/"
            )
          }
        >
          Admin 
        </button>
      </div>
      <div className="footer">
        <img className="dal-logo" src={dalLogo} height={50} />
        <img className="escom-logo" src={escomLogo} height={50} />
      </div>
    </div>
  );
};

export default DashBoard;
