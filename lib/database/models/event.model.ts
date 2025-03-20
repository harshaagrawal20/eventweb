import { model, models, Schema, Document } from "mongoose";

export interface IEvent extends Document {
    _id: string;
    title: string;
    description?: string;
    location?: string;
    createdAt: Date; // Fixed typo (from createAt)
    imageUrl: string;
    startDateTime: Date;
    endDateTime: Date;
    price?: string; // Change to number if needed
    isFree: boolean;
    url?: string;
    category: {_id:string ,name:string}
    organizer: {_id:string ,firstName:string , LastName:string}
}

const EventSchema = new Schema<IEvent>({
    title: { type: String, required: true },
    description: { type: String },
    location: { type: String },
    createdAt: { type: Date, default: Date.now }, // Fixed typo
    imageUrl: { type: String, required: true },
    startDateTime: { type: Date, default: Date.now },
    endDateTime: { type: Date, default: Date.now },
    price: { type: String }, // Consider changing to Number if calculations are involved
    isFree: { type: Boolean, default: false },
    url: { type: String },
    category: { type: Schema.Types.ObjectId, ref: "Category" },
    organizer: { type: Schema.Types.ObjectId, ref: "User" },
});

const Event = models.Event || model<IEvent>("Event", EventSchema);
export default Event;
