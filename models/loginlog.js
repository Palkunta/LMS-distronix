'use strict';

const {
  Model
} = require('sequelize');

module.exports = (sequelize, DataTypes) => {

  class LoginLog extends Model {

    static associate(models) {

      LoginLog.belongsTo(models.User, {
        foreignKey: 'user_id'
      });

    }

  }

  LoginLog.init({

    user_id: DataTypes.INTEGER,

    login_at: DataTypes.DATE

  }, {

    sequelize,

    modelName: 'LoginLog',

    tableName: 'login_logs',

    underscored: true,

    timestamps: false

  });

  return LoginLog;

};