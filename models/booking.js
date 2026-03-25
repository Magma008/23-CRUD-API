module.exports = (sequelize, DataTypes) => {
    const Booking = sequelize.define("Booking", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        cartId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        finishedAt: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        paymentMethodId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        deliveryMethodId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        discountCouponId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        statusId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
    });

    Booking.associate = (models) => {
        Booking.belongsTo(models.Cart, { foreignKey: "cartId" });
        Booking.belongsTo(models.PaymentMethod, { foreignKey: "paymentMethodId" });
        Booking.belongsTo(models.DeliveryMethod, { foreignKey: "deliveryMethodId" });
        Booking.belongsTo(models.TicketStatus, { foreignKey: "statusId" });
    };

    return Booking;
};
