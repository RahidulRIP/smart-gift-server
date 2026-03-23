import mongoose from "mongoose";
import config from "./app/config/index.js";
import app from "./app/app.js";

async function main() {
  try {
    await mongoose.connect(config.database_url as string, {
      dbName: "smart-gift",
    });
    console.log("✅ Database connected successfully!");

    app.listen(config.port, () => {
      console.log(`🎁 Smart-Gift Server is listening on port ${config.port}`);
    });
  } catch (err) {
    console.log("❌ Failed to connect to database", err);
  }
}

main();
