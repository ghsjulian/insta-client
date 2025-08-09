const express = require("express");
const cors = require("cors");
const app = express();
const { sequelize, connectDB } = require("./db/db.config");
const PORT = 3000;

app.use(cors({ origin: "*" }));
app.use(express.json({ limit: "800mb" }));
app.use(express.urlencoded({ extended: true }));

const startServer = async () => {
    await connectDB();
    await sequelize.sync();

    app.listen(PORT, () => {
        console.log(`\n[+] Sever Listening - localhost:${PORT}`);
    });
};

startServer();
