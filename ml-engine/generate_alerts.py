import pandas as pd

df = pd.read_csv("risk_results.csv")

def severity(score):

    if score >= 80:
        return "CRITICAL"

    elif score >= 60:
        return "HIGH"

    elif score >= 30:
        return "MEDIUM"

    else:
        return "LOW"

df["severity"] = df["risk_score"].apply(severity)

alerts = df[df["severity"] != "LOW"]

print("Total Records:", len(df))
print("Alerts Found:", len(alerts))

print(alerts[
    [
        "user_id",
        "risk_score",
        "severity"
    ]
].head())

alerts.to_csv(
    "alerts.csv",
    index=False
)
