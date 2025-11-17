import mongoose from "mongoose";
const { Schema } = mongoose;

const EventSchema = new Schema({
  EventId: {
    type: String,
    required: true,
  },
  EventName: {
    type: String,
    required: true,
  },
  Description: {
    type: String,
  },
  ImageUrl: {
    type: String,
  },
  EventDate: {
    type: String,
  },
});

export default mongoose.models.Event || mongoose.model("Event", EventSchema);
