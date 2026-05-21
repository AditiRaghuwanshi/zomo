

// import { Request, Response } from "express";
// import User from "../model/user.js";
// import jwt from "jsonwebtoken"

// export const loginUser = async(req:Request, res:Response) => {

//     try {
//       const {email, picture, name} = req.body

//       let user = await User.findOne({email})
//       if(!user) {
//          user = await User.create({
//             name, 
//             email,
//             image: picture,
//          });
//       }
//       const token = jwt.sign({user}, process.env.JWT_SEC as string, {
//         expiresIn: "15d",
//       });

//       res.status(200).json({message: "logged success",
//         token, 
//         user,
//       })
//     }catch(error: any){
//           res.status(500).json({
//             message: error.message,
//           });
//     }
// };


// both are same functions second one automated trycatch no need to remake it first manually


// import { Request, Response } from "express";
import User from "../model/user.js";
import jwt from "jsonwebtoken"
import TryCatch from "../middlewares/trycatch.js";

export const loginUser = TryCatch(async(req,res) => {
     const {name, email, picture} = req.body;
     let user = await User.findOne({email});

     if(!user) {
        user = await User.create({
            name,
            email,
            image: picture,
        });
     }
     const token = jwt.sign({user}, process.env.JWT_SEC as string, {
        expiresIn: "15d",
     });
     res.status(200).json({
        message: "login success!",
        token,
        user,
     });
})

export default loginUser;