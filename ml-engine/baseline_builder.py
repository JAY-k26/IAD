import pandas as pd

logs = pd.read_csv("../datasets/data_access_logs.csv")

baseline = logs.groupby("user_id").agg({
    "action": lambda x: x.mode()[0],
    "resource": lambda x: x.mode()[0],
    "time_classification": lambda x: x.mode()[0],
    "timestamp": "count"
})

baseline.rename(columns={
    "action": "normal_action",
    "resource": "normal_resource",
    "time_classification": "normal_time",
    "timestamp": "access_frequency"
}, inplace=True)

print(baseline.head())

baseline.to_csv("user_baselines.csv")