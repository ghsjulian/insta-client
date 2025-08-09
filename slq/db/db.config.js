const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("test", "root", "root", {
    host: "localhost:3306",
    dialect: "mysql",
    logging: false
});

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log("\n[+] MySQL Connected Successfully!");
    } catch (err) {
        console.error("\n[!] MySQL Connection Error:", err.message);
        process.exit(1);
    }
};

module.exports = { sequelize, connectDB };
