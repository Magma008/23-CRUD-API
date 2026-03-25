module.exports = (sequelize, DataTypes) => {
    const Customer = sequelize.define("Customer", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        firstName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        lastName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        hashedPassword: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        birthDate: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        gender: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        langId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        hashedRefreshToken: {
            type: DataTypes.STRING,
            allowNull: true,
        },
    });

    Customer.associate = (models) => {
        Customer.belongsTo(models.Lang, { foreignKey: "langId" });
        Customer.hasMany(models.Cart, { foreignKey: "customerId" });
        Customer.hasMany(models.CustomerCard, { foreignKey: "customerId" });
        Customer.hasMany(models.CustomerAddress, { foreignKey: "customerId" });
    };

    return Customer;
};
