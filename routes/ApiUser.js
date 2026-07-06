import express from "express";
import * as usercontroller from "../controllers/usercontroller.js";
const router = express.Router();

// user routes 
router.post("/create" , usercontroller.createusercontroller);


export default router;