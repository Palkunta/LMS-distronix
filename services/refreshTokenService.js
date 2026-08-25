const crypto = require("crypto");
const { RefreshToken } = require("../models");


const createRefreshToken = async (userId) => {

    // generate a random token 
    const token = crypto.randomBytes(64).toString("hex");

    // Refresh Token expires in 7 days

    const expiresAt = new Date();

    expiresAt.setDate(
        expiresAt.getDate() + 7
    );

    // storing in a database

    await RefreshToken.create({
        user_id : userId,
        token : token,
        expires_at : expiresAt,
        revoked : false
    });

    return token ;
}

const findRefreshToken = async (token) => {

    return await RefreshToken.findOne({

        where : {
            token : token
        }
    });
};

const revokeRefreshToken = async (token) => {

    const refreshToken = await RefreshToken.findOne({
        where : {
            token : token
        }
    });

    if (!refreshToken) {
        return null;
    }


    await refreshToken.update({
        revoked: true
    });


    return refreshToken;

}

module.exports = {
    createRefreshToken,
    findRefreshToken,
    revokeRefreshToken
}

