import pandas as pd

logs = pd.read_csv("../datasets/data_access_logs.csv")
baseline = pd.read_csv("user_baselines.csv")

merged = logs.merge(
    baseline,
    on="user_id",
    how="left"
)

merged["action_anomaly"] = (
    merged["action"] != merged["normal_action"]
)

merged["resource_anomaly"] = (
    merged["resource"] != merged["normal_resource"]
)

merged["time_anomaly"] = (
    merged["time_classification"] != merged["normal_time"]
)

print(
    merged[
        [
            "user_id",
            "action_anomaly",
            "resource_anomaly",
            "time_anomaly"
        ]
    ].head()
)

merged.to_csv("anomaly_results.csv", index=False)