import Navbar from "../components/Navbar";

function Investigation() {

  const alertData = JSON.parse(
    localStorage.getItem("selectedAlert")
  );

  if (!alertData) {
    return (
      <>
        <Navbar />

        <div style={{ padding: "20px" }}>
          <h2>No Alert Selected</h2>
          <p>
            Please select an alert from the Alerts page.
          </p>
        </div>
      </>
    );
  }

  const riskScore = Number(alertData.risk_score);

  const recommendation =
    riskScore >= 80
      ? "Immediate Investigation Required"
      : riskScore >= 60
      ? "Review Within 24 Hours"
      : "Monitor User Activity";

  const severityColor =
    alertData.severity === "CRITICAL"
      ? "red"
      : alertData.severity === "HIGH"
      ? "orange"
      : "#eab308";

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "20px",
          minHeight: "100vh"
        }}
      >
        <h1>Investigation Center</h1>

        <div
          style={{
            border: `2px solid ${severityColor}`,
            borderRadius: "12px",
            padding: "25px",
            marginTop: "20px",
            boxShadow: "0px 0px 10px rgba(0,0,0,0.2)"
          }}
        >
          <h2>
            Alert Investigation Report
          </h2>

          <hr />

          <p>
            <strong>User ID:</strong>{" "}
            {alertData.user_id}
          </p>

          <p>
            <strong>Action:</strong>{" "}
            {alertData.action}
          </p>

          <p>
            <strong>Resource:</strong>{" "}
            {alertData.resource}
          </p>

          <p>
            <strong>Timestamp:</strong>{" "}
            {alertData.timestamp}
          </p>

          <p>
            <strong>Risk Score:</strong>{" "}
            {alertData.risk_score}
          </p>

          <p>
            <strong>Severity:</strong>{" "}
            <span
              style={{
                color: severityColor,
                fontWeight: "bold"
              }}
            >
              {alertData.severity}
            </span>
          </p>

          <p>
            <strong>Reason:</strong>{" "}
            {alertData.reason}
          </p>

          <h3>
            Risk Level Visualization
          </h3>

          <div
            style={{
              width: "100%",
              height: "30px",
              backgroundColor: "#333",
              borderRadius: "10px",
              overflow: "hidden",
              marginBottom: "20px"
            }}
          >
            <div
              style={{
                width: `${riskScore}%`,
                height: "100%",
                backgroundColor:
                  riskScore >= 80
                    ? "red"
                    : riskScore >= 60
                    ? "orange"
                    : "#22c55e"
              }}
            />
          </div>

          <h3>
            Recommended Action
          </h3>

          <div
            style={{
              padding: "15px",
              borderRadius: "8px",
              border: "1px solid gray"
            }}
          >
            {recommendation}
          </div>

          <h3
            style={{
              marginTop: "25px"
            }}
          >
            Analyst Notes
          </h3>

          <ul>
            <li>
              Verify whether the access was
              business-related.
            </li>

            <li>
              Review user activity from the
              last 24 hours.
            </li>

            <li>
              Check for unusual export or
              download patterns.
            </li>

            <li>
              Validate access permissions
              against user role.
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default Investigation;