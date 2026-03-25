module.exports = (sequelize, DataTypes) => {
    const EventType = sequelize.define("EventType", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        parentEventTypeId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
    });

    EventType.associate = (models) => {
        EventType.hasMany(models.Event, { foreignKey: "eventTypeId" });
    };

    return EventType;
};
