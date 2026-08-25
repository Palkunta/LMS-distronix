'use strict';

const {
  Model
} = require('sequelize');

module.exports = (sequelize, DataTypes) => {

  class RefreshToken extends Model {

    static associate(models) {

      RefreshToken.belongsTo(models.User, {
        foreignKey: 'user_id'
      });

    }

  }

  RefreshToken.init({

    user_id: DataTypes.INTEGER,

    token: DataTypes.TEXT,

    expires_at: DataTypes.DATE,

    revoked: DataTypes.BOOLEAN,

    created_at: DataTypes.DATE

  }, {

    sequelize,

    modelName: 'RefreshToken',

    tableName: 'refresh_tokens',

    underscored: true,

    timestamps: false

  });

  return RefreshToken;
};