import User from "../models/User.js";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

// User Registration
// export const register = async(req, res) => {
//     try {

//         // Hashing the Password
//         const salt = bcrypt.genSaltSync(10)
//         const hash = bcrypt.hashSync(req.body.password, salt)

//         const newUser = new User({
//             username: req.body.username,
//             email: req.body.email,
//             password: hash,
//             photo: req.body.photo
//         })

//         await newUser.save()
//         res.status(200).json({success:true, message:'Successfully Registered'})

//     } catch(err) {
//         res.status(500).json({success:false, message:'Registration Failed'})
//         console.log(err)
//     }
// };

// // User Login
// export const login = async(req, res) => {

//     const email = req.body.email
    
//     try {

//         const user = await User.findOne({email})
//         // If user does not exist
//         if(!user) {
//             return res.status(404).json({success:false, message:'User not found'})
//         }

//         // If user exists then check the password
//         const checkCorrectPassword = await bcrypt.compare(req.body.password, user.password)

//         // If Password is incorrect
//         if(!checkCorrectPassword) {
//             return res.status(401).json({success:false, message:'Incorrect email or Password'})
//         }

//         const {password, role, ...rest} = user._doc

//         // Create JWT
//         const token = jwt.sign({id: user._id, role: user.role}, process.env.JWT_SECRET_KEY,
//             {expiresIn: "15d"})

//         // Set token in the browser cookies and send the response to the client
//         res.cookie('accessToken', token, {
//             httpOnly: true,
//             expires: token.expiresIn
//         }).status(200).json({token, data:{...rest}, role})

//     } catch(err) {
//         res.status(500).json({success:false, message:'Failed to Login'})
//     }
// };


// User Registration
export const register = async (req, res) => {
    try {
        // Validate Input (you can use Joi or express-validator here)
        // Hashing the Password
        const salt = bcrypt.genSaltSync(10);
        const hash = bcrypt.hashSync(req.body.password, salt);

        const newUser = new User({
            username: req.body.username,
            email: req.body.email,
            password: hash,
            photo: req.body.photo
        });

        await newUser.save();
        res.status(200).json({success: true, message: 'Successfully Registered'});
    } catch (err) {
        console.log(err);  // Log error for server-side debugging
        res.status(500).json({success: false, message: 'Registration Failed', error: err.message});
    }
};

// User Login
export const login = async (req, res) => {
    const email = req.body.email;

    try {
        const user = await User.findOne({email});
        if (!user) {
            return res.status(404).json({success: false, message: 'User not found'});
        }
        const checkCorrectPassword = await bcrypt.compare(req.body.password, user.password);
        if (!checkCorrectPassword) {
            return res.status(401).json({success: false, message: 'Incorrect email or Password'});
        }
        const {password, role, ...rest} = user._doc;
        const token = jwt.sign({id: user._id, role: user.role}, process.env.JWT_SECRET_KEY, {
            expiresIn: '15d'
        });
        const expirationDate = new Date(Date.now() + 15 * 24 * 60 * 60 * 1000); // 15 days
        res.cookie('accessToken', token, {
            httpOnly: true,
            expires: expirationDate,
            sameSite: 'lax', // Adjust as per your requirements
        }).status(200).json({token, data: {...rest}, role});
    } catch (err) {
        console.log(err); 
        res.status(500).json({success: false, message: 'Failed to Login', error: err.message});
    }
};

// export const google = async (req, res,next) => {
// try{
//     const user=await User.findOne({email:req.body.email})
//     if(user){
//         const token=jwt.sign({id:user._id, role:user.role}, process.env.JWT_SECRET_KEY);
//         const {password:pass,...rest}=user._doc;
//         res.cookie('accessToken', token, {httpOnly: true, expires: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000)}) // 15 days
//         res.status(200).json(rest)
        
//     }
//     else{
//         const generatedPassword = Math.random().toString(36).slice(-8);
//         const salt = bcrypt.genSaltSync(10);
//         const hash = bcrypt.hashSync(generatedPassword, salt);
//         const newUser = new User({
//             username: req.body.name.split(' ')[0],
//             email: req.body.email,
//             password: hash, 
//         })
//         await newUser.save()

//         const token=jwt.sign({id:newUser._id, role:newUser.role}, process.env.JWT_SECRET_KEY);
//         const {password:pass,...rest}=newUser._doc;
//         res.cookie('accessToken', token, {httpOnly: true, expires: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000)}) 
//         res.status(200).json(rest)
//     }
// }
// catch(error){
//     next(error)
// }
// }

import admin from 'firebase-admin';

export const google = async (req, res, next) => {
  try {
    const { idToken } = req.body;
    if (!idToken) return res.status(400).json({ message: 'No token provided' });
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    const email = decodedToken.email;
    const name = decodedToken.name || email.split('@')[0];

    let user = await User.findOne({ email });

    if (!user) {
      const generatedPassword = Math.random().toString(36).slice(-8);
      const salt = bcrypt.genSaltSync(10);
      const hash = bcrypt.hashSync(generatedPassword, salt);

      user = new User({
        username: name,
        email,
        password: hash,
      });

      await user.save();
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET_KEY);
    const { password: pass, ...rest } = user._doc;

    res.cookie('accessToken', token, {
      httpOnly: true,
      expires: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      sameSite: 'lax',
    });

    res.status(200).json(rest);
  } catch (error) {
    next(error);
  }
};
