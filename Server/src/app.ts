import  express  from "express";
import dotenv from "dotenv";
import cors from "cors";
import router from "./routes/pageRoutes";
import dbConnect from "./config/db";
import cookieParser from 'cookie-parser';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true}))
dotenv.config();
const allowedOrigin = process.env.FRONTEND_ORIGIN || "http://localhost:5173";
app.use(cors({
  origin: allowedOrigin, 
  credentials: true,
  methods: ["GET","POST","DELETE","PUT","PATCH","OPTIONS"],
  allowedHeaders: ["Content-Type","token","Authorization"]
}));
app.options(/.*/, cors({
  origin: allowedOrigin,
  credentials: true,
  methods: ["GET","POST","DELETE","PUT","PATCH","OPTIONS"],
  allowedHeaders: ["Content-Type","token","Authorization"]
}));
app.use(cookieParser());
dbConnect();

app.use("/api/v1",router);

const PORT = process.env.PORT || 3000;
app.listen(PORT,()=>{
  console.log(`Server is running on port ${PORT}`)
})