import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
  {
    enquiry: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Enquiry",
      required: true,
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
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);
assignmentSchema.index({ enquiry: 1, inspector: 1 });

export default mongoose.model("Assignment", assignmentSchema);
