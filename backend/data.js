import mongoose from "mongoose";
import User from "./models/user.model.js";
import Package from "./models/package.model.js";
import Booking from "./models/booking.model.js";
import RatingReview from "./models/ratings_reviews.model.js";


// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/travel-tourism-app", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log(err));

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Package.deleteMany({});
    await Booking.deleteMany({});
    await RatingReview.deleteMany({});

    // ===== USERS =====
    const users = await User.insertMany([
      {
        username: "John Doe",
        email: "john@example.com",
        password: "123456",
        address: "123 Main St, City A",
        phone: "9876543210",
      },
      {
        username: "Jane Smith",
        email: "jane@example.com",
        password: "123456",
        address: "456 Elm St, City B",
        phone: "9876543211",
      },
      {
        username: "Alice Brown",
        email: "alice@example.com",
        password: "123456",
        address: "789 Oak St, City C",
        phone: "9876543212",
      },
      {
        username: "Bob Johnson",
        email: "bob@example.com",
        password: "123456",
        address: "101 Pine St, City D",
        phone: "9876543213",
      },
      {
        username: "Charlie Lee",
        email: "charlie@example.com",
        password: "123456",
        address: "202 Maple St, City E",
        phone: "9876543214",
      },
    ]);

    // ===== PACKAGES =====
    const packages = await Package.insertMany([
      {
        packageName: "Tokyo Adventure",
        packageDescription: "Explore the best of Tokyo in 5 days.",
        packageDestination: "Tokyo",
        packageDays: 5,
        packageNights: 4,
        packageAccommodation: "Hotel",
        packageTransportation: "Bus",
        packageMeals: "Breakfast",
        packageActivities: "Sightseeing, Shopping",
        packagePrice: 1200,
        packageDiscountPrice: 1000,
        packageOffer: true,
        packageImages: ["tokyo1.jpg", "tokyo2.jpg"],
      },
      {
        packageName: "Paris Getaway",
        packageDescription: "Romantic trip to Paris for 3 days.",
        packageDestination: "Paris",
        packageDays: 3,
        packageNights: 2,
        packageAccommodation: "Hotel",
        packageTransportation: "Metro & Bus",
        packageMeals: "Breakfast",
        packageActivities: "Eiffel Tower, Louvre",
        packagePrice: 900,
        packageDiscountPrice: 850,
        packageOffer: false,
        packageImages: ["paris1.jpg", "paris2.jpg"],
      },
      {
        packageName: "New York City Tour",
        packageDescription: "Experience NYC in 4 days.",
        packageDestination: "New York",
        packageDays: 4,
        packageNights: 3,
        packageAccommodation: "Hotel",
        packageTransportation: "Subway",
        packageMeals: "Breakfast",
        packageActivities: "Sightseeing, Broadway",
        packagePrice: 1100,
        packageDiscountPrice: 1050,
        packageOffer: true,
        packageImages: ["nyc1.jpg", "nyc2.jpg"],
      },
      {
        packageName: "Sydney Explorer",
        packageDescription: "Discover Sydney in 6 days.",
        packageDestination: "Sydney",
        packageDays: 6,
        packageNights: 5,
        packageAccommodation: "Hotel",
        packageTransportation: "Bus",
        packageMeals: "Breakfast & Dinner",
        packageActivities: "Opera House, Beach",
        packagePrice: 1500,
        packageDiscountPrice: 1400,
        packageOffer: true,
        packageImages: ["sydney1.jpg", "sydney2.jpg"],
      },
      {
        packageName: "London Highlights",
        packageDescription: "See the best of London in 3 days.",
        packageDestination: "London",
        packageDays: 3,
        packageNights: 2,
        packageAccommodation: "Hotel",
        packageTransportation: "Bus & Tube",
        packageMeals: "Breakfast",
        packageActivities: "London Eye, Museums",
        packagePrice: 950,
        packageDiscountPrice: 900,
        packageOffer: false,
        packageImages: ["london1.jpg", "london2.jpg"],
      },
    ]);

    // ===== BOOKINGS =====
    await Booking.insertMany([
      {
        packageDetails: packages[0]._id,
        buyer: users[0]._id,
        totalPrice: 1000,
        persons: 2,
        date: "2025-12-20",
      },
      {
        packageDetails: packages[1]._id,
        buyer: users[1]._id,
        totalPrice: 850,
        persons: 1,
        date: "2025-11-10",
      },
      {
        packageDetails: packages[2]._id,
        buyer: users[2]._id,
        totalPrice: 1050,
        persons: 3,
        date: "2025-12-05",
      },
      {
        packageDetails: packages[3]._id,
        buyer: users[3]._id,
        totalPrice: 1400,
        persons: 2,
        date: "2025-12-25",
      },
      {
        packageDetails: packages[4]._id,
        buyer: users[4]._id,
        totalPrice: 900,
        persons: 1,
        date: "2025-11-28",
      },
    ]);

    // ===== RATINGS & REVIEWS =====
    await RatingReview.insertMany([
      {
        rating: 5,
        review: "Amazing experience!",
        packageId: packages[0]._id,
        userRef: users[0]._id,
        username: users[0].username,
      },
      {
        rating: 4,
        review: "Very good trip",
        packageId: packages[1]._id,
        userRef: users[1]._id,
        username: users[1].username,
      },
      {
        rating: 5,
        review: "Loved it!",
        packageId: packages[2]._id,
        userRef: users[2]._id,
        username: users[2].username,
      },
      {
        rating: 3,
        review: "Could be better",
        packageId: packages[3]._id,
        userRef: users[3]._id,
        username: users[3].username,
      },
      {
        rating: 4,
        review: "Nice experience",
        packageId: packages[4]._id,
        userRef: users[4]._id,
        username: users[4].username,
      },
    ]);

    console.log("Data inserted successfully!");
    process.exit();
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

seedData();
