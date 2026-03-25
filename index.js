const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { sequelize } = require("./models");
const setupSwagger = require("./swagger/swagger");

const langRoutes = require("./routes/langRoutes");
const regionRoutes = require("./routes/regionRoutes");
const typesRoutes = require("./routes/typesRoutes");
const districtRoutes = require("./routes/districtRoutes");
const venueRoutes = require("./routes/venueRoutes");
const venuePhotoRoutes = require("./routes/venuePhotoRoutes");
const venueTypesRoutes = require("./routes/venueTypesRoutes");
const paymentMethodRoutes = require("./routes/paymentMethodRoutes");
const deliveryMethodRoutes = require("./routes/deliveryMethodRoutes");
const ticketStatusRoutes = require("./routes/ticketStatusRoutes");
const seatTypeRoutes = require("./routes/seatTypeRoutes");
const eventTypeRoutes = require("./routes/eventTypeRoutes");
const humanCategoryRoutes = require("./routes/humanCategoryRoutes");
const adminRoutes = require("./routes/adminRoutes");
const customerRoutes = require("./routes/customerRoutes");
const customerCardRoutes = require("./routes/customerCardRoutes");
const customerAddressRoutes = require("./routes/customerAddressRoutes");
const eventRoutes = require("./routes/eventRoutes");
const seatRoutes = require("./routes/seatRoutes");
const ticketRoutes = require("./routes/ticketRoutes");
const cartRoutes = require("./routes/cartRoutes");
const cartItemRoutes = require("./routes/cartItemRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

dotenv.config();

const index = express();
const PORT = process.env.PORT || 5432;

index.use(express.json());
index.use(cors({ origin: "*" }));

setupSwagger(index);

index.use("/lang", langRoutes);
index.use("/region", regionRoutes);
index.use("/type", typesRoutes);
index.use("/district", districtRoutes);
index.use("/venue", venueRoutes);
index.use("/venuePhoto", venuePhotoRoutes);
index.use("/venueTypes", venueTypesRoutes);
index.use("/paymentMethod", paymentMethodRoutes);
index.use("/deliveryMethod", deliveryMethodRoutes);
index.use("/ticketStatus", ticketStatusRoutes);
index.use("/seatType", seatTypeRoutes);
index.use("/eventType", eventTypeRoutes);
index.use("/humanCategory", humanCategoryRoutes);
index.use("/admin", adminRoutes);
index.use("/customer", customerRoutes);
index.use("/customerCard", customerCardRoutes);
index.use("/customerAddress", customerAddressRoutes);
index.use("/event", eventRoutes);
index.use("/seat", seatRoutes);
index.use("/ticket", ticketRoutes);
index.use("/cart", cartRoutes);
index.use("/cartItem", cartItemRoutes);
index.use("/booking", bookingRoutes);

// Keep model definitions in sync with the existing DB schema.
// This is important after switching business date/time fields to `DataTypes.STRING`.
sequelize.sync({ alter: true }).then(() => {
    console.log("Database 📊 is connected.");
    index.listen(PORT, () => {
        console.log(`Server is running at http://localhost:${PORT}`);
    });
}).catch((err) => console.log("Database error 🛑:", err));
