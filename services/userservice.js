

export const createuserservice = (req , res) => {
    try {
        let reqbody = req.body;
        return {status:"success" , message:"user created successfully" , data:reqbody};

    }catch(error) {
        console.log(error);
        res.status(500).json({message:'Internal server error'});

    }
}