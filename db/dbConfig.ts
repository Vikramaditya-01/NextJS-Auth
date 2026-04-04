import mongoose from "mongoose";

export async function connectToDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    const connection = mongoose.connection;

    connection.on("connected", () => {
      console.log("mongodb connected succesfully");
    });

    connection.on("error", (err) => {
      console.log(
        "mongodb connection error. please make sure MongoDB is running" + err,
      );
      process.exit();
    });
  } catch (error) {
    console.log("Something went wrong! ");
    console.error("Error connecting to the database:", error);
  }
}
