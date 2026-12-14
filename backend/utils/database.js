// import mongoose from "mongoose";
// import dotenv from "dotenv";

// dotenv.config({
//     path:" ./.env"

// });

// const databaseConnection = () => {
//     mongoose.connect(process.env.MONGO_URI).then(()=>{
//         console.log("mongodb connected successfully");
//     }).catch((error)=>{
//         console.log(error);
//     })
// };
// export default databaseConnection;





import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

let cached = globalThis.mongoose;

if (!cached) {
    cached = globalThis.mongoose = {
        conn: null,
        promise: null
    };
}

const databaseConnection = async () => {
    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        cached.promise = mongoose.connect(process.env.MONGO_URI)
            .then((mongooseInstance) => mongooseInstance)
            .catch((error) => {
                cached.promise = null;
                throw error;
            });
    }

    cached.conn = await cached.promise;
    console.log("MongoDB connected successfully");

    return cached.conn;
};

export default databaseConnection;