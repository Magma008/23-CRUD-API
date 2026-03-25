module.exports = (sequelize, DataTypes) => {
    const Seat = sequelize.define("Seat", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        sector: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        rowNumber: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        number: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        venueId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        seatTypeId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        locationInSchema: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
    });

    Seat.associate = (models) => {
        Seat.belongsTo(models.Venue, { foreignKey: "venueId" });
        Seat.belongsTo(models.SeatType, { foreignKey: "seatTypeId" });
        Seat.hasMany(models.Ticket, { foreignKey: "seatId" });
    };

    return Seat;
};
