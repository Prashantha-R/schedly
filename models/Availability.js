import mongoose from "mongoose";

const AvailabilitySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    duration: {
      type: Number,
      default: 30,
    },
    timezone: {
      type: String,
      default: "Asia/Kolkata",
    },
    weeklyHours: {
      type: Object,
      default: {
        monday: [{ start: "09:00", end: "17:00" }],
        tuesday: [{ start: "09:00", end: "17:00" }],
        wednesday: [{ start: "09:00", end: "17:00" }],
        thursday: [{ start: "09:00", end: "17:00" }],
        friday: [{ start: "09:00", end: "17:00" }],
        saturday: [],
        sunday: [],
      },
    },
  },
  { timestamps: true }
);

export default mongoose.models.Availability ||
  mongoose.model("Availability", AvailabilitySchema);