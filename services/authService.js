const { User , LoginLog } = require("../models");
const refreshTokenService = require("./refreshTokenService");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


const login = async ( username , password ) => {

    // 1. find user 

    const user = await User.findOne({
        where : {
            username : username 
        }
    });

    // lets say user does not exist

    if(!user) return null ;

    // 2. compare password with bcrypt hash

    const passwordMatch = await bcrypt.compare(
        password,
        user.password
    );

    // lets say wrong password

    if(!passwordMatch) {
        return null ;
    }
    
    // create Login History

    await LoginLog.create({
        user_id : user.id
    });


    // 3. create jwt

    const accessToken = jwt.sign(
        {
            id: user.id,
            username: user.username,
            role_id: user.role_id
        },

        process.env.JWT_SECRET,

        {
            expiresIn: process.env.JWT_EXPIRES_IN || "15m"
        }
    );

    const refreshToken = await refreshTokenService.createRefreshToken(
        user.id
    );

    return {
        accessToken,
        refreshToken
    }

}

const refreshAccessToken = async (token) => {

    const storedToken =
        await refreshTokenService.findRefreshToken(
            token
        );


    // Token doesn't exist
    if (!storedToken) {
        return null;
    }


    // Token was revoked
    if (storedToken.revoked) {
        return null;
    }


    // Token expired
    if (new Date() > new Date(storedToken.expires_at)) {
        return null;
    }


    // Get user
    const user = await User.findByPk(
        storedToken.user_id
    );


    if (!user) {
        return null;
    }


    // Create new access token
    const accessToken = jwt.sign(

        {
            id: user.id,
            username: user.username,
            role_id: user.role_id
        },

        process.env.JWT_SECRET,

        {
            expiresIn:
            process.env.JWT_EXPIRES_IN || "15m"
        }

    );


    return accessToken;

};

const logout = async (token) => {

    return await refreshTokenService
        .revokeRefreshToken(token);

};

module.exports = {
    login,
    refreshAccessToken,
    logout
}