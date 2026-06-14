import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Users() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    axios.get("http://localhost:5000/alerts")
      .then((res) => {

        const alerts = res.data;

        const userMap = {};

        alerts.forEach(alert => {

          if (!userMap[alert.user_id]) {

            userMap[alert.user_id] = {
              user_id: alert.user_id,
              totalAlerts: 0,
              highestRisk: 0
            };

          }

          userMap[alert.user_id].totalAlerts++;

          userMap[alert.user_id].highestRisk =
            Math.max(
              userMap[alert.user_id].highestRisk,
              Number(alert.risk_score)
            );

        });

        const usersArray =
          Object.values(userMap);

        usersArray.forEach(user => {

          if (user.highestRisk >= 80)
            user.riskLevel = "HIGH";

          else if (user.highestRisk >= 60)
            user.riskLevel = "MEDIUM";

          else
            user.riskLevel = "LOW";

        });

        setUsers(usersArray);

      });

  }, []);

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>

        <h1>User Analytics</h1>

        <table
          border="1"
          style={{
            width: "100%",
            borderCollapse: "collapse"
          }}
        >

          <thead>
            <tr>
              <th>User ID</th>
              <th>Total Alerts</th>
              <th>Highest Risk Score</th>
              <th>Current Risk Level</th>
            </tr>
          </thead>

          <tbody>

            {users.map((user, index) => (

              <tr key={index}>

                <td>{user.user_id}</td>

                <td>{user.totalAlerts}</td>

                <td>{user.highestRisk}</td>

                <td
                  style={{
                    color:
                      user.riskLevel === "HIGH"
                        ? "red"
                        : user.riskLevel === "MEDIUM"
                        ? "orange"
                        : "green",
                    fontWeight: "bold"
                  }}
                >
                  {user.riskLevel}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
    </>
  );
}

export default Users;