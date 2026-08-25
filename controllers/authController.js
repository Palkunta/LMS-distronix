const authService = require("../services/authService");


const login = async (req, res, next) => {

    try {

        const { username , password } = req.body;


        // Validate input
        if (!username || !password) {

            return res.status(400).json({
                success: false,
                message: "Username and password are required"
            });

        }


        const result = await authService.login(
            username,
            password
        );


        // Invalid credentials
        if (!result) {

            return res.status(401).json({
                success: false,
                message: "Invalid username or password"
            });

        }


        res.status(200).json({

            success: true,

            message: "Login successful",

            data: result

        });

    } catch (error) {

        next(error);

    }

};

const refreshToken = async ( req , res , next ) => {

    try {

        const { refreshToken } = req.body ;

        if(!refreshToken) {
            return res.status(400).json({
                success : false ,
                message : "Refresh token is required"
            })
        }

        const storedToken =
            await authService.refreshAccessToken(
                refreshToken
            );

        if (!storedToken) {

            return res.status(401).json({
                success: false,
                message: "Invalid or expired refresh token"
            });

        }
        res.status(200).json({

            success: true,

            data: {
                accessToken: storedToken
            }

        });
    } catch ( err ) {

        next(err);
        refreshToken

    }

}


const logout = async (req,res,next) => {

    try {
        const {refreshToken} = req.body;

        if(!refreshToken) return res.status(400).json({
            success : false , 
            message : "Refresh token not found"
        });
        
        const revoked =
            await authService.logout(
                refreshToken
            );


        if (!revoked) {

            return res.status(404).json({
                success: false,
                message: "Refresh token not found"
            });

        }

        res.status(200).json({
            success : true ,
            message : "Logout successful"
        });
    } catch ( err ){
        next(err);
    }
} 
module.exports = {
    login,
    refreshToken,
    logout
};