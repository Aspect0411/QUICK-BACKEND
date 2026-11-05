import { User } from '../models/user.model.js';

const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // basic validation
        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are required!" });
        }
        // Existing user check
        const existing = await User.findOne({ email: email.toLowerCase() });
        if (existing) {
            return res.status(400).json({ message: "User already exists"});
        }

        // Create new user
        const user = await User.create({
            username,
            email: email.toLowerCase(),
            password,
            loggedIn: false
        })

        res.status(201).json({
            message: "User registered successfully",
            user: { id: user._id, email: user.email, username: user.username }
        });
    }
    catch (err) {
        res.status(500).json({ message: "Internal server error", err: err.message });
    }
}

const loginUser = async (req, res) => {
    try {
        //checking if user exists
        const { email, password } = req.body

        const user = await user.findOne({
            email: email.toLowerCase()
        })

        if (!user) {
            return res.status(400).json({
                message: "User not Found"
            })
        }

        //compare passwords
        const isMatch = await user.comparePasword(password)
        if(!isMatch) return res.status(400).json({
            message: "Invalid credentials"
        }) 

        res.status(200).json({
            message: "User Logged in",
            user: {
                id: user._id,
                email: user.email,
                username: user.username
            }
        })
    }
    catch (error){
        res.status(500).json({
            message: "Internal Server Error"
        })
    }

}


export {
    registerUser,
    loginUser
}
