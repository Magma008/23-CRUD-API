module.exports = (sequelize, DataTypes) => {
    const Event = sequelize.define("Event", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        photo: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        startDate: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        startTime: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        finishDate: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        finishTime: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        info: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        eventTypeId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        humanCategoryId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        venueId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        langId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        releaseDate: {
            type: DataTypes.STRING,
            allowNull: true,
        },
    });

    Event.associate = (models) => {
        Event.belongsTo(models.EventType, { foreignKey: "eventTypeId" });
        Event.belongsTo(models.HumanCategory, { foreignKey: "humanCategoryId" });
        Event.belongsTo(models.Venue, { foreignKey: "venueId" });
        Event.belongsTo(models.Lang, { foreignKey: "langId" });
        Event.hasMany(models.Ticket, { foreignKey: "eventId" });
    };

    return Event;
};
