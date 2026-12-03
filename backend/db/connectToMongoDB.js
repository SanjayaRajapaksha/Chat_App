// import mongoose from "mongoose";

// const connectToMongoDB = async () => {
// 	try {
// 		await mongoose.connect(process.env.MONGO_DB_URI);
// 		console.log("Connected to MongoDB");
// 	} catch (error) {
// 		console.log("Error connecting to MongoDB", error.message);
// 	}
// };

// export default connectToMongoDB;
import mongoose from "mongoose";

const connectToMongoDB = async () => {
	try {
		await mongoose.connect("mongodb://127.0.0.1:27017/chat_app");
		console.log("Connected to MongoDB");
	} catch (error) {
		console.log("Error connecting to MongoDB:", error.message);
		process.exit(1);
	}
};

export default connectToMongoDB;