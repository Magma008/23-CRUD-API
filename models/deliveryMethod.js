module.exports = (sequelize, DataTypes) => {
    const DeliveryMethod = sequelize.define("DeliveryMethod", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    });

    DeliveryMethod.associate = (models) => {
        DeliveryMethod.hasMany(models.Booking, { foreignKey: "deliveryMethodId" });
    };

    return DeliveryMethod;
};
