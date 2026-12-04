//@ts-nocheck
import mongoose from "mongoose";
import { unescapeSanitized } from "./../utils/croakLength.js";
import config from "./../config/global-config.json" assert { type: "json" };
const { croakMaximumLength } = config;

const croakSchema = new mongoose.Schema({
  author: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
  },
  text: {
    type: String,
    required: [true, "Please write something"],
    // Count the text as typed: xss-clean has already turned "<" into "&lt;"
    validate: {
      validator: (text: string) =>
        unescapeSanitized(text).length <= croakMaximumLength,
      message: `Croaks can have at most ${croakMaximumLength} characters`,
    },
    minLength: [1, `Please write something`],
  },
  likes: [
    {
      type: mongoose.Schema.ObjectId,
      ref: "User",
    },
  ],
  /*comments: [
    {
      type: mongoose.Schema.ObjectId,
      ref: "Croak",
    },
  ],*/
  postedAt: { type: Date },
});

croakSchema.index({ author: 1 });
croakSchema.index({ text: 1 });
croakSchema.index({ likes: 1 });
croakSchema.index({ postedAt: -1 });

croakSchema.pre("save", function (next: Function) {
  if (this.isNew) this.postedAt = Date.now() - 1000;
  next();
});

interface ICroak {}
interface ICroakMethods {}
type CroakModel = Model<ICroak, ICroakMethods>;
const Croak = mongoose.model<CroakModel>("Croak", croakSchema);

export default Croak;
