module.exports = (sequelize, DataTypes) => {
    const Cart = sequelize.define("Cart", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        customerId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        finishedAt: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        statusId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
    });

    Cart.associate = (models) => {
        Cart.belongsTo(models.Customer, { foreignKey: "customerId" });
        Cart.belongsTo(models.TicketStatus, { foreignKey: "statusId" });
        Cart.hasMany(models.CartItem, { foreignKey: "cartId" });
        Cart.hasOne(models.Booking, { foreignKey: "cartId" });
    };

    return Cart;
};
