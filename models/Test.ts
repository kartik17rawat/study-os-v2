import mongoose, {
  Schema,
  Document,
  models,
} from "mongoose";

export interface ITest extends Document {
  title: string;

  subject:
    | "Physics"
    | "Chemistry"
    | "Maths";

  chapter: string;

  type:
    | "Chapter Test"
    | "Part Test"
    | "Mock Test"
    | "JEE Main"
    | "JEE Advanced";

  totalMarks: number;

  obtainedMarks: number;

  accuracy: number;

  rank: number;

  duration: number;

  testDate: Date;

  status:
    | "Pending Analysis"
    | "Analyzed";

  notes: string;

  userId: mongoose.Types.ObjectId;
}

const TestSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    subject: {
      type: String,
      enum: [
        "Physics",
        "Chemistry",
        "Maths",
      ],
      required: true,
    },

    chapter: {
      type: String,
      default: "",
    },

    type: {
      type: String,
      enum: [
        "Chapter Test",
        "Part Test",
        "Mock Test",
        "JEE Main",
        "JEE Advanced",
      ],
      required: true,
    },

    totalMarks: {
      type: Number,
      required: true,
    },

    obtainedMarks: {
      type: Number,
      required: true,
    },

    accuracy: {
      type: Number,
      default: 0,
    },

    rank: {
      type: Number,
      default: 0,
    },

    duration: {
      type: Number,
      default: 180,
    },

    testDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "Pending Analysis",
        "Analyzed",
      ],
      default: "Pending Analysis",
    },

    notes: {
      type: String,
      default: "",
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

export default models.Test ||
  mongoose.model<ITest>(
    "Test",
    TestSchema
  );