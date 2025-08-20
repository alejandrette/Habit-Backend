import { model, Schema, Document } from "mongoose";

interface IHabitLog extends Document {
  habitId: Schema.Types.ObjectId;
  date: Date;
  completed: boolean;
}

const habitLogSchema = new Schema<IHabitLog>({
  habitId: { type: Schema.Types.ObjectId, ref: "Habit", required: true },
  date: { type: Date, required: true },
  completed: { type: Boolean, required: true }
}, {
  timestamps: true,
  versionKey: false
})

export default model<IHabitLog>("HabitLog", habitLogSchema);