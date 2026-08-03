import mongoose, { Schema, Document, models } from "mongoose";

export interface ITask extends Document {
  title: string;
  subject: string;
  chapter: string;
  priority: "Low" | "Medium" | "High";
  status: "Pending" | "Completed";
  dueDate: Date;
  userId: mongoose.Types.ObjectId;
}

const TaskSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    subject: {
      type: String,
      required: true,
    },

    chapter: {
      type: String,
      default: "",
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },

    status: {
      type: String,
      enum: ["Pending", "Completed"],
      default: "Pending",
    },

    dueDate: {
      type: Date,
    },

    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default models.Task ||
  mongoose.model<ITask>("Task", TaskSchema);