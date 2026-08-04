import mongoose, {
  Schema,
  Document,
  models,
} from "mongoose";

export interface IRevision extends Document {
  title: string;

  subject:
    | "Physics"
    | "Chemistry"
    | "Maths";

  chapter: string;

  stage:
    | "Revision 1"
    | "Revision 2"
    | "Revision 3"
    | "Revision 4"
    | "Final Revision";

  revisionDate: Date;

  duration: number;

  status:
    | "Pending"
    | "Completed";

  notes: string;

  userId: mongoose.Types.ObjectId;
}

const RevisionSchema = new Schema(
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

    stage: {
      type: String,
      enum: [
        "Revision 1",
        "Revision 2",
        "Revision 3",
        "Revision 4",
        "Final Revision",
      ],
      default: "Revision 1",
    },

    revisionDate: {
      type: Date,
      required: true,
    },

    duration: {
      type: Number,
      default: 60,
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Completed",
      ],
      default: "Pending",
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

export default models.Revision ||
  mongoose.model<IRevision>(
    "Revision",
    RevisionSchema
  );