import mongoose, { Document, Schema } from "mongoose";
import { IUser } from "./User";

export interface IBoard extends Document {
  title: string;
  columns: string[];
  user: IUser["_id"];
  createdAt: Date;
}

const BoardSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    columns: {
      type: [String],
      required: true,
      default: ["Pendente", "Em andamento", "Concluído"],
    },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model<IBoard>("Board", BoardSchema);
