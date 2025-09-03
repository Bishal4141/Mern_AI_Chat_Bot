import app from "./app.js";
import { config} from "dotenv";
import connectToDatabase from "./db/connection.js";
config();

const PORT = process.env.PORT;

// connections and listeners 
connectToDatabase().then(() =>{
    app.listen(PORT, () => console.log(`Server is running & connected to DB on port ${PORT}`));
}).catch((error)=> console.log(error));

