module.exports = (sequelize, DataTypes) => {
    const District = sequelize.define("District", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        regionId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    });

    District.associate = (models) => {
        District.belongsTo(models.Region, { foreignKey: "regionId" });
        District.hasMany(models.Venue, { foreignKey: "districtId" });
        District.hasMany(models.CustomerAddress, { foreignKey: "districtId" });
    };

    return District;
};
