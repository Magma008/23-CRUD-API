module.exports = (sequelize, DataTypes) => {
    const Venue = sequelize.define("Venue", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        address: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        location: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        site: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        venueSchema: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        regionId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        districtId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
    });

    Venue.associate = (models) => {
        Venue.belongsTo(models.Region, { foreignKey: "regionId" });
        Venue.belongsTo(models.District, { foreignKey: "districtId" });
        Venue.hasMany(models.VenuePhoto, { foreignKey: "venueId" });
        Venue.hasMany(models.Seat, { foreignKey: "venueId" });
        Venue.hasMany(models.Event, { foreignKey: "venueId" });
        Venue.belongsToMany(models.Types, {
            through: models.VenueTypes,
            foreignKey: "venueId",
            otherKey: "typeId",
        });
    };

    return Venue;
};
