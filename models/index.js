const Sequelize = require("sequelize");
const sequelize = require("../config/database");

const Lang = require("./lang")(sequelize, Sequelize.DataTypes);
const Region = require("./region")(sequelize, Sequelize.DataTypes);
const District = require("./district")(sequelize, Sequelize.DataTypes);
const Types = require("./types")(sequelize, Sequelize.DataTypes);
const Venue = require("./venue")(sequelize, Sequelize.DataTypes);
const VenuePhoto = require("./venuePhoto")(sequelize, Sequelize.DataTypes);
const VenueTypes = require("./venueTypes")(sequelize, Sequelize.DataTypes);
const PaymentMethod = require("./paymentMethod")(sequelize, Sequelize.DataTypes);
const DeliveryMethod = require("./deliveryMethod")(sequelize, Sequelize.DataTypes);
const TicketStatus = require("./ticketStatus")(sequelize, Sequelize.DataTypes);
const SeatType = require("./seatType")(sequelize, Sequelize.DataTypes);
const EventType = require("./eventType")(sequelize, Sequelize.DataTypes);
const HumanCategory = require("./humanCategory")(sequelize, Sequelize.DataTypes);
const Admin = require("./admin")(sequelize, Sequelize.DataTypes);
const Customer = require("./customer")(sequelize, Sequelize.DataTypes);
const CustomerCard = require("./customerCard")(sequelize, Sequelize.DataTypes);
const CustomerAddress = require("./customerAddress")(sequelize, Sequelize.DataTypes);
const Event = require("./event")(sequelize, Sequelize.DataTypes);
const Seat = require("./seat")(sequelize, Sequelize.DataTypes);
const Ticket = require("./ticket")(sequelize, Sequelize.DataTypes);
const Cart = require("./cart")(sequelize, Sequelize.DataTypes);
const CartItem = require("./cartItem")(sequelize, Sequelize.DataTypes);
const Booking = require("./booking")(sequelize, Sequelize.DataTypes);

const models = {
    Lang,
    Region,
    District,
    Types,
    Venue,
    VenuePhoto,
    VenueTypes,
    PaymentMethod,
    DeliveryMethod,
    TicketStatus,
    SeatType,
    EventType,
    HumanCategory,
    Admin,
    Customer,
    CustomerCard,
    CustomerAddress,
    Event,
    Seat,
    Ticket,
    Cart,
    CartItem,
    Booking,
};

Object.keys(models).forEach((name) => {
    if (typeof models[name].associate === "function") {
        models[name].associate(models);
    }
});

module.exports = {
    sequelize,
    Sequelize,
    ...models,
};
