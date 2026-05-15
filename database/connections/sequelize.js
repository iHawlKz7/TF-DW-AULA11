import dotenv from "dotenv";
import { Sequelize } from "sequelize";

dotenv.config({
    quiet: true,
    path: process.cwd() + "/.env"
});

export default (() => {

    return new Sequelize(
        process.env.POSTGRES_DB,
        process.env.POSTGRES_USER,
        process.env.POSTGRES_PASSWORD,
        {
            host: process.env.POSTGRES_HOST,
            port: Number(process.env.POSTGRES_PORT),
            dialect: "postgres",
            logging: false
        }
    );

})();