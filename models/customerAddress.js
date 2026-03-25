module.exports = (sequelize, DataTypes) => {
    const CustomerAddress = sequelize.define("CustomerAddress", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        customerId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        regionId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        districtId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        street: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        house: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        flat: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        location: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        postIndex: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        info: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
    });

    CustomerAddress.associate = (models) => {
        CustomerAddress.belongsTo(models.Customer, { foreignKey: "customerId" });
        CustomerAddress.belongsTo(models.Region, { foreignKey: "regionId" });
        CustomerAddress.belongsTo(models.District, { foreignKey: "districtId" });
    };

    return CustomerAddress;
};
