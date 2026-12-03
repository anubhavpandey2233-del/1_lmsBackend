const Users = require("../model/user.model");
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")


const register = async (req, res) => {
    try {
        console.log(req.body);

        const { email, password } = req.body
        console.log("emailemailemail", email, password);

        const user = await Users.findOne({ email })
        console.log("user", user);

        if (user) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "User already exist"
            })
        }

        const hashPassword = await bcrypt.hash(password, 10)
        console.log("hashPassword", hashPassword);


        const userData = await Users.create({ ...req.body, password: hashPassword })

        const uData = await Users.find({ email }).select("-password -isVerified")

        res.status(200).json({
            success: true,
            data: uData,
            message: "User Created Successfully..."
        })



    } catch (error) {
        res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error" + error.message
        })
    }
}

const generateToken = async (_id) => {
    try {
        const user = await Users.findById(_id)
        console.log("user", user);

        const accessToken = await jwt.sign(
            { _id: user._id, role: user.role },
            process.env.ACCESS_SECRET,
            { expiresIn: '1h' }
        )

        const refreshToken = await jwt.sign(
            { _id: user._id },
            process.env.REFRESH_SECRET,
            { expiresIn: '2 days' }
        )

        user.refreshToken = refreshToken

        await user.save()

        return {
            accessToken,
            refreshToken
        }



    } catch (error) {
        throw new Error("Token not found: " + error.message)

    }
}


const generateNewTokens = async (req, res) => {
    try {
        const refreshTokenCookie = req.cookies.refreshToken
        console.log("generateNewTokens refreshToken", refreshTokenCookie);

        //https://mattermost.com/blog/json-web-token-jwt-authentication-in-nodejs-applications/

        if (!refreshTokenCookie) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Invalid Refress Token"
            })
        }

        const decoded = jwt.verify(refreshTokenCookie, process.env.REFRESH_SECRET)
        console.log("decoded", decoded);

        const user = await Users.findById(decoded._id)
        console.log("User User", user);

        if (user.refreshToken !== refreshTokenCookie) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Token not matched"
            })
        }
        

        const { accessToken, refreshToken } = await generateToken(user._id)
        console.log("accessToken", accessToken);
        console.log("refreshToken", refreshToken);


        return res
            .cookie("accessToken", accessToken, { secure: true, httpOnly: true, maxAge: 60 * 60 * 1000 })
            .cookie("refreshToken", refreshToken, { secure: true, httpOnly: true, maxAge: 24 * 60 * 60 * 1000 })
            .status(200).
            json({
                success: true,
                data: user,
                message: "Access Token Added"
            })


    } catch (error) {
         res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error" + error.message
        })
    }
}

const login = async (req, res) => {
    try {

        const { email, password } = req.body
        console.log("email", email);

        const userExists = await Users.findOne({ email })
        console.log("userExists", userExists);

        if (!userExists) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "User not exists"
            })
        }

        const comparePassword = await bcrypt.compare(password, userExists.password);
        console.log("comparePassword", comparePassword);

        if (!comparePassword) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Email/Password not matched"
            })
        }

        const { accessToken, refreshToken } = await generateToken(userExists._id)

        console.log("accessToken", accessToken);
        console.log("refreshToken", refreshToken);




        return res
            .cookie("accessToken", accessToken, { secure: true, httpOnly: true, maxAge: 60 * 60 * 1000 })
            .cookie("refreshToken", refreshToken, { secure: true, httpOnly: true, maxAge: 24 * 60 * 60 * 1000 })
            .status(400).
            json({
                success: true,
                data: userExists,
                message: "Access Token Added"
            })




    } catch (error) {
        res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error" + error.message
        })
    }
}

module.exports = {
    register,
    login,
    generateNewTokens
}