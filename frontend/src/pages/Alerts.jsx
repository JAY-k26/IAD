import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Alerts() {

  const navigate = useNavigate();

  const [alerts, setAlerts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {

    axios
      .get("http://localhost:5000/alerts")
      .then((res) => {
        setAlerts(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  const handleAlertClick = (alertItem) => {

    localStorage.setItem(
      "selectedAlert",
      JSON.stringify(alertItem)
    );

    navigate("/investigation");
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>

        <h1>Security Alerts</h1>

        <input
          type="text"
          placeholder="Search User ID..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          style={{
            padding: "10px",
            width: "300px",
            marginBottom: "20px",
            borderRadius: "5px"
          }}
        />

        <table
          border="1"
          style={{
            width: "100%",
            borderCollapse: "collapse"
          }}
        >
          <thead>
            <tr>
              <th>User</th>
              <th>Action</th>
              <th>Resource</th>
              <th>Risk Score</th>
              <th>Severity</th>
              <th>Reason</th>
            </tr>
          </thead>

          <tbody>

            {alerts
              .filter((alertItem) =>
                alertItem.user_id
                  .toLowerCase()
                  .includes(
                    search.toLowerCase()
                  )
              )
              .map((alertItem, index) => (

                <tr
                  key={index}
                  onClick={() =>
                    handleAlertClick(alertItem)
                  }
                  style={{
                    cursor: "pointer"
                  }}
                >

                  <td>{alertItem.user_id}</td>

                  <td>{alertItem.action}</td>

                  <td>{alertItem.resource}</td>

                  <td>{alertItem.risk_score}</td>

                  <td
                    style={{
                      color:
                        alertItem.severity ===
                        "CRITICAL"
                          ? "red"
                          : alertItem.severity ===
                            "HIGH"
                          ? "orange"
                          : "#eab308",
                      fontWeight: "bold"
                    }}
                  >
                    {alertItem.severity}
                  </td>

                  <td>{alertItem.reason}</td>

                </tr>

              ))}

          </tbody>

        </table>

      </div>
    </>
  );
}

export default Alerts;