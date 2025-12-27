import mongoose from "mongoose";

export class Database {
  public static async connect(): Promise<void> {
    try {
      await mongoose.connect(process.env.MONGO_URI as string);
      console.log("✅ MongoDB Connected");
    } catch (error) {
      console.error("❌ MongoDB Error", error);
      process.exit(1);
    }
  }
}
export default Database
