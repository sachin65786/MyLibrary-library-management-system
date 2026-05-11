import mongoose from "mongoose";

const requestSchema = new mongoose.Schema({
  bookTitle: String,
  requestedBy: String,
  date: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Request", requestSchema);