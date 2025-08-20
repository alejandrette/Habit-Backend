import { model, Schema, Document } from "mongoose";

interface IHabit extends Document {
  title: string;
  description?: string;
  frequency: "daily" | "weekly" | "monthly";
  status: boolean;
}

const habitSchema = new Schema<IHabit>({
  title: { type: String, required: true },
  description: { type: String, required: false },
  frequency: { type: String, required: true, enum: ["daily", "weekly", "monthly"] },
  status: { type: Boolean, required: true }
}, {
  timestamps: true,
  versionKey: false
})

export default model<IHabit>("Habit", habitSchema);