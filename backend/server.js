

app.get("/users", (req, res) => {

    const alerts = require("../ml-engine/alerts.json");

    const usersMap = {};

    alerts.forEach(alert => {

        if (!usersMap[alert.user_id]) {

            usersMap[alert.user_id] = {
                user_id: alert.user_id,
                totalAlerts: 0,
                highestRisk: 0
            };
        }

        usersMap[alert.user_id].totalAlerts++;

        usersMap[alert.user_id].highestRisk = Math.max(
            usersMap[alert.user_id].highestRisk,
            Number(alert.risk_score)
        );

    });

    const users = Object.values(usersMap);

    users.forEach(user => {

        if (user.highestRisk >= 80)
            user.riskLevel = "HIGH";
        else if (user.highestRisk >= 60)
            user.riskLevel = "MEDIUM";
        else
            user.riskLevel = "LOW";

    });

    res.json(users);

});