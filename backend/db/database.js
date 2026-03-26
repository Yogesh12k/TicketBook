require('dotenv').config({quiet: true});
const mongoose = require("mongoose")
mongoose.connect(process.env.MONGODB_URI)
console.log(process.env.MONGODB_URI);


const SchemaOfMumbai = new mongoose.Schema({
    Name : String,
    TrainNumber : Number,
    Seats : Number,
    Time : String,
})

const SchemaOfAhmedabad = new mongoose.Schema({
    Name : String,
    TrainNumber : Number,
    Seats : Number,
    Time : String,
})

const SchemaOfBooking = new mongoose.Schema({
    PassengerName:String,
    Age:Number,
    Gender:String,
    TrainNumber: Number,
    Journeydate:Date,
    SeatsBooked: Number,
})

const Mumbai = mongoose.model('Mumbai' , SchemaOfMumbai);
const Ahmedabad = mongoose.model('Ahmedabad' , SchemaOfAhmedabad);
const Booking = mongoose.model('Booking' , SchemaOfBooking);
module.exports = {
    Mumbai,
    Ahmedabad,
    Booking
}
