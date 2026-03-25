module.exports = (sequelize, DataTypes) => {
    const HumanCategory = sequelize.define("HumanCategory", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        startAge: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        finishAge: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        gender: {
            type: DataTypes.STRING,
            allowNull: true,
        },
    });

    HumanCategory.associate = (models) => {
        HumanCategory.hasMany(models.Event, { foreignKey: "humanCategoryId" });
    };

    return HumanCategory;
};
