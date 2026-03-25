module.exports = (sequelize, DataTypes) => {
    const VenueTypes = sequelize.define("VenueTypes", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        venueId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        typeId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    });

    VenueTypes.associate = (models) => {
        VenueTypes.belongsTo(models.Venue, { foreignKey: "venueId" });
        VenueTypes.belongsTo(models.Types, { foreignKey: "typeId" });
    };

    return VenueTypes;
};
