module.exports = (sequelize, DataTypes) => {
    const CartItem = sequelize.define("CartItem", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        ticketId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        cartId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    });

    CartItem.associate = (models) => {
        CartItem.belongsTo(models.Cart, { foreignKey: "cartId" });
        CartItem.belongsTo(models.Ticket, { foreignKey: "ticketId" });
    };

    return CartItem;
};
