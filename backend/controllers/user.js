// import { User } from "../models/userModel.js";
// import bcryptjs from "bcryptjs";
// import jwt from "jsonwebtoken";

// export const Login = async(req,res)=>{
//     try {
//         const {email,password} = req.body;
//         if(!email || !password){
//             return res.status(401).json({
//                 message:"Invalid data",
//                 success:false
//             })
//         };
//         const user = await User.findOne({email});
//         if(!user){
//             return res.status(401).json({
//                 message:"Invalid email or password",
//                 success:false
//             });
//         }

//         const isMatch = await bcryptjs.compare(password, user.password);
//         if(!isMatch){
//             return res.status(401).json({
//                 message:"Invalid email or password",
//                 success:false
//             });
//         }
//        const tokenData = {
//         id:user._id
//        }
//         const token = await jwt.sign(tokenData, "dfbvdkjzfnvkjzdnfvkzdnjf",{expiresIn:"1h"});

//         return res.status(200).cookie("token", token).json({
//             message:`Welcome back ${user.fullName}`,
//             user,
//             success:true
//         });

//     } catch (error) {
//         console.log(error);
//     }
// }

// export const Logout = async (req,res) => {
//     return res.status(200).cookie("token", "", {expiresIn:new Date(Date.now()), httpOnly:true}).json({
//         message:"User logged out successfully.",
//         success:true,
//     });
// }

// export const Register = async (req,res) =>{
//     try {
//         const {fullName, email, password} = req.body;
//         if(!fullName || !email || !password){
//             return res.status(401).json({
//                 message:"Invalid data",
//                 success:false
//             })
//         }
//         const user = await User.findOne({email});
//         if(user){
//             return res.status(401).json({
//                 message:"This email is already used",
//                 success:false,
//             })
//         }

//         const hashedPassword = await bcryptjs.hash(password,16);

//         await User.create({
//             fullName,
//             email,
//             password:hashedPassword
//         });

//         return res.status(201).json({
//             message:"Account created successfully.",
//             success:true,
//         })

//     } catch (error) {
//         console.log(error);
//     }
// };




import { User } from "../models/userModel.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

// Cookie configuration
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 60 * 60 * 1000,
    path: "/"
};

// LOGIN
export const Login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required",
                success: false
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
                success: false
            });
        }

        const isMatch = await bcryptjs.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password",
                success: false
            });
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing");
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        const userData = user.toObject();
        delete userData.password;

        return res.status(200)
            .cookie("token", token, cookieOptions)
            .json({
                message: `Welcome back ${user.fullName}`,
                user: userData,
                success: true
            });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};

// LOGOUT
export const Logout = async (req, res) => {
    try {
        return res.status(200)
            .clearCookie("token", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
                path: "/"
            })
            .json({
                message: "User logged out successfully",
                success: true
            });

    } catch (error) {
        console.error("Logout Error:", error);

        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};

// REGISTER
export const Register = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        if (!fullName || !email || !password) {
            return res.status(400).json({
                message: "All fields are required",
                success: false
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: "This email is already registered",
                success: false
            });
        }

        const hashedPassword = await bcryptjs.hash(password, 16);

        await User.create({
            fullName: fullName.trim(),
            email: normalizedEmail,
            password: hashedPassword
        });

        return res.status(201).json({
            message: "Account created successfully",
            success: true
        });

    } catch (error) {
        console.error("Register Error:", error);

        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};