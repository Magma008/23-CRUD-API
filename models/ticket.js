module.exports = (sequelize, DataTypes) => {
    const Ticket = sequelize.define("Ticket", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        eventId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        seatId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        },
        serviceFee: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: true,
            defaultValue: 0,
        },
        statusId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        ticketType: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
    });

    Ticket.associate = (models) => {
        Ticket.belongsTo(models.Event, { foreignKey: "eventId" });
        Ticket.belongsTo(models.Seat, { foreignKey: "seatId" });
        Ticket.belongsTo(models.TicketStatus, { foreignKey: "statusId" });
        Ticket.hasMany(models.CartItem, { foreignKey: "ticketId" });
    };

    return Ticket;
};
