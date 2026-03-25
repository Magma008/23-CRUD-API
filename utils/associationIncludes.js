const {
    Region,
    District,
    Types,
    Venue,
    PaymentMethod,
    DeliveryMethod,
    TicketStatus,
    SeatType,
    EventType,
    HumanCategory,
    Customer,
    Lang,
    Event,
    Seat,
    Ticket,
    Cart,
} = require("../models");

const venueInclude = {
    model: Venue,
    attributes: {
        exclude: ["regionId", "districtId"],
    },
    include: [{ model: Region }, { model: District }],
};

// Separate Venue include objects: shared refs break Ticket→Event+Seat joins in Sequelize.
const eventVenueInclude = {
    model: Venue,
    attributes: {
        exclude: ["regionId", "districtId"],
    },
    include: [{ model: Region }, { model: District }],
};

const seatVenueInclude = {
    model: Venue,
    attributes: {
        exclude: ["regionId", "districtId"],
    },
    include: [{ model: Region }, { model: District }],
};

const eventInclude = {
    model: Event,
    attributes: {
        exclude: ["eventTypeId", "humanCategoryId", "venueId", "langId"],
    },
    include: [
        { model: EventType },
        { model: HumanCategory },
        { model: Lang },
        eventVenueInclude,
    ],
};

const seatInclude = {
    model: Seat,
    attributes: {
        exclude: ["seatTypeId", "venueId"],
    },
    include: [{ model: SeatType }, seatVenueInclude],
};

const ticketInclude = {
    model: Ticket,
    attributes: {
        exclude: ["eventId", "seatId", "statusId"],
    },
    include: [{ model: TicketStatus }, eventInclude, seatInclude],
};

const cartNestedIncludes = [
    { model: Customer, attributes: { exclude: ["langId"] }, include: [{ model: Lang }] },
    { model: TicketStatus },
];

const cartIncludeNested = {
    model: Cart,
    attributes: { exclude: ["customerId", "statusId"] },
    include: cartNestedIncludes,
};

module.exports = {
    region: {},
    district: {
        attributes: { exclude: ["regionId"] },
        include: [{ model: Region }],
    },
    venue: {
        attributes: { exclude: ["regionId", "districtId"] },
        include: [{ model: Region }, { model: District }],
    },
    venuePhoto: {
        attributes: { exclude: ["venueId"] },
        include: [venueInclude],
    },
    venueTypes: {
        attributes: { exclude: ["venueId", "typeId"] },
        include: [
            { model: Venue, attributes: { exclude: ["regionId", "districtId"] }, include: [{ model: Region }, { model: District }] },
            { model: Types },
        ],
    },
    eventType: {},
    customer: {
        attributes: { exclude: ["langId"] },
        include: [{ model: Lang }],
    },
    customerCard: {
        attributes: { exclude: ["customerId"] },
        include: [{ model: Customer, attributes: { exclude: ["langId"] }, include: [{ model: Lang }] }],
    },
    customerAddress: {
        attributes: { exclude: ["customerId", "regionId", "districtId"] },
        include: [
            { model: Customer, attributes: { exclude: ["langId"] }, include: [{ model: Lang }] },
            { model: Region },
            { model: District, attributes: { exclude: ["regionId"] }, include: [{ model: Region }] },
        ],
    },
    event: {
        attributes: { exclude: ["eventTypeId", "humanCategoryId", "venueId", "langId"] },
        include: [
            { model: EventType },
            { model: HumanCategory },
            { model: Lang },
            venueInclude,
        ],
    },
    seat: {
        attributes: { exclude: ["seatTypeId", "venueId"] },
        include: [{ model: SeatType }, venueInclude],
    },
    ticket: {
        attributes: { exclude: ["eventId", "seatId", "statusId"] },
        include: [{ model: TicketStatus }, eventInclude, seatInclude],
    },
    cart: {
        attributes: { exclude: ["customerId", "statusId"] },
        include: cartNestedIncludes,
    },
    cartItem: {
        attributes: { exclude: ["ticketId", "cartId"] },
        include: [cartIncludeNested, ticketInclude],
    },
    booking: {
        attributes: { exclude: ["cartId", "paymentMethodId", "deliveryMethodId", "statusId"] },
        include: [
            { model: PaymentMethod },
            { model: DeliveryMethod },
            { model: TicketStatus },
            cartIncludeNested,
        ],
    },
};
