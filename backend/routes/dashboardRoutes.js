app.get("/dashboard", (req, res) => {

    const data = require("../ml-engine/dashboard.json");

    res.json(data);

});