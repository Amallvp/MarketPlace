import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
  {
    enquiry: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Enquiry",
      required: true,
      unique: true,
    },
    bid: { type: mongoose.Schema.Types.ObjectId, ref: "Bid", required: true },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    inspector: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    confirmedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("Assignment", assignmentSchema);
