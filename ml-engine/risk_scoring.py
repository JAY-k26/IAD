import pandas as pd

# Load anomaly detection output
df = pd.read_csv("anomaly_results.csv")


def calculate_risk(row):

    risk = 0
    reasons = []

    # High sensitivity data
    if row["resource_sensitivity"] == "high":
        risk += 30
        reasons.append("High Sensitivity Data")

    # Export operation
    if row["action"] == "export_data":
        risk += 25
        reasons.append("Data Export")

    # Access at unusual time
    if row["time_anomaly"]:
        risk += 15
        reasons.append("Abnormal Time")

    # Accessing unusual resource
    if row["resource_anomaly"]:
        risk += 15
        reasons.append("Unusual Resource")

    # Performing unusual action
    if row["action_anomaly"]:
        risk += 15
        reasons.append("Unusual Action")

    return pd.Series([
        risk,
        ", ".join(reasons)
    ])


# Create risk_score and reason columns
df[["risk_score", "reason"]] = df.apply(
    calculate_risk,
    axis=1
)

print(
    df[
        [
            "user_id",
            "risk_score",
            "reason"
        ]
    ].head()
)

# Save results
df.to_csv(
    "risk_results.csv",
    index=False
)

print("\nRisk scoring completed.")
print("Output saved to risk_results.csv")