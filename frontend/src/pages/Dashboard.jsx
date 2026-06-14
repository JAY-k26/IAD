


import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

function Dashboard() {

  const [stats, setStats] = useState({
    total: 0,
    critical: 0,
    high: 0,
    medium: 0
  });

  const [chartData, setChartData] = useState([]);
  const [topAlerts, setTopAlerts] = useState([]);
  const [trendData, setTrendData] = useState([]);

  useEffect(() => {

    axios.get("http://localhost:5000/alerts")
      .then((res) => {

        const alerts = res.data;

        const critical = alerts.filter(
          alert => alert.severity === "CRITICAL"
        ).length;

        const high = alerts.filter(
          alert => alert.severity === "HIGH"
        ).length;

        const medium = alerts.filter(
          alert => alert.severity === "MEDIUM"
        ).length;

        setStats({
          total: alerts.length,
          critical,
          high,
          medium
        });

        setChartData([
          {
            severity: "Critical",
            count: critical
          },
          {
            severity: "High",
            count: high
          },
          {
            severity: "Medium",
            count: medium
          }
        ]);

        const topFive = [...alerts]
          .sort(
            (a, b) =>
              Number(b.risk_score) -
              Number(a.risk_score)
          )
          .slice(0, 5);
          // .slice(45, 65);


        setTopAlerts(topFive);

        const dailyMap = {};

        alerts.forEach((alert) => {

          const date =
            alert.timestamp?.split(" ")[0] ||
            "Unknown";

          dailyMap[date] =
            (dailyMap[date] || 0) + 1;

        });

        const trendArray = Object.keys(dailyMap)
          .sort()
          .slice(-10)
          .map((date) => ({
            date,
            alerts: dailyMap[date]
          }));

        setTrendData(trendArray);

      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "20px",
          minHeight: "100vh"
        }}
      >

        <h1
          style={{
            textAlign: "center",
            marginBottom: "30px"
          }}
        >
          Insider Threat Dashboard
        </h1>

        {/* Summary Cards */}

        <div
          style={{
            display: "flex",
            gap: "20px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "40px"
          }}
        >

          <div style={totalCard}>
            <h2>Total Alerts</h2>
            <h1>{stats.total}</h1>
          </div>

          <div style={criticalCard}>
            <h2>Critical</h2>
            <h1>{stats.critical}</h1>
          </div>

          <div style={highCard}>
            <h2>High</h2>
            <h1>{stats.high}</h1>
          </div>

          <div style={mediumCard}>
            <h2>Medium</h2>
            <h1>{stats.medium}</h1>
          </div>

        </div>

        {/* Severity Distribution */}

        <div
          style={{
            border: "1px solid #333",
            borderRadius: "12px",
            padding: "20px",
            marginBottom: "40px"
          }}
        >

          <h2
            style={{
              textAlign: "center",
              marginBottom: "20px"
            }}
          >
            Severity Distribution
          </h2>

          <ResponsiveContainer
            width="100%"
            height={400}
          >
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="severity" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="count"
                fill="#4f46e5"
              />
            </BarChart>
          </ResponsiveContainer>

        </div>

        {/* Top 5 Critical Alerts */}

        <div
          style={{
            marginBottom: "40px"
          }}
        >

          <h2>Top 5 Critical Alerts</h2>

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
                <th>Risk Score</th>
                <th>Severity</th>
              </tr>
            </thead>

            <tbody>

              {topAlerts.map((alert, index) => (

                <tr key={index}>

                  <td>{alert.user_id}</td>

                  <td>{alert.risk_score}</td>

                  <td
                    style={{
                      color:
                        alert.severity === "CRITICAL"
                          ? "red"
                          : alert.severity === "HIGH"
                            ? "orange"
                            : "#eab308",
                      fontWeight: "bold"
                    }}
                  >
                    {alert.severity}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* Daily Alert Trend */}

        <div
          style={{
            border: "1px solid #333",
            borderRadius: "12px",
            padding: "20px"
          }}
        >

          <h2
            style={{
              textAlign: "center",
              marginBottom: "20px"
            }}
          >
            Daily Alerts Trend
          </h2>

          <ResponsiveContainer
            width="100%"
            height={350}
          >
            <LineChart data={trendData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="date" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="alerts"
                stroke="#22c55e"
                strokeWidth={3}
              />

            </LineChart>
          </ResponsiveContainer>

        </div>

      </div>
    </>
  );
}

const commonCard = {
  width: "220px",
  padding: "20px",
  borderRadius: "12px",
  textAlign: "center",
  boxShadow: "0px 0px 10px rgba(0,0,0,0.2)"
};

const totalCard = {
  ...commonCard,
  border: "2px solid #3b82f6"
};

const criticalCard = {
  ...commonCard,
  border: "2px solid #ef4444"
};

const highCard = {
  ...commonCard,
  border: "2px solid #f97316"
};

const mediumCard = {
  ...commonCard,
  border: "2px solid #eab308"
};

export default Dashboard;