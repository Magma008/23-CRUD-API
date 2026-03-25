module.exports = (sequelize, DataTypes) => {
    const Types = sequelize.define("Types", {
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

    Types.associate = (models) => {
        Types.belongsToMany(models.Venue, {
            through: models.VenueTypes,
            foreignKey: "typeId",
            otherKey: "venueId",
        });
    };

    return Types;
};
