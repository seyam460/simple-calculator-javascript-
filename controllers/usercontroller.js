
import {cretateUserservice} from "../controllers/userservice.js";

// create user controller 
export const createusercontroller = async (req, res) => {
    let result = createuserservice(req , res);
    return res.status(200).json(result);
}

