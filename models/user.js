'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      User.belongsTo(models.Role, {
        foreignKey: "role_id"
      });
      User.hasMany(models.Record, {
        foreignKey : 'user_id'
      });
      User.hasMany(models.LoginLog, {
        foreignKey : 'user_id'
      });
      User.hasMany(models.RefreshToken, {
          foreignKey: 'user_id'
      });
    }
  }
  User.init({
    name: DataTypes.STRING,
    username: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING,
    role_id: DataTypes.INTEGER,
    registration_date: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'User',
    tableName : 'users',
    underscored : true ,
    timestamps : false
  });
  return User;
};
