import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    location: { type: String, required: true },
    commodityName: { type: String, required: true },
    commodityType: { type: String, required: true },
    volume: { type: Number, required: true },
    budgetMin: Number,
    budgetMax: Number,
    inspectionType: {
      type: String,
      enum: ["physical", "chemical", "both"],
      required: true,
    },
    preferredDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ["open", "assigned", "completed", "cancelled"],
      default: "open",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Enquiry", enquirySchema);
