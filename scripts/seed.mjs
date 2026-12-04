// Seeds a fresh Croaker database with a few demo users and croaks.
// Uses the app's own compiled Mongoose models (dist/server/models), so
// passwords are hashed exactly as on signup. Idempotent: skips if users exist.
//
// Usage (inside the app container): node scripts/seed.mjs
import mongoose from "mongoose";
import User from "../dist/server/models/userModel.js";
import Croak from "../dist/server/models/croakModel.js";

const DB = (process.env.DATABASE || "").replace(
  "<PASSWORD>",
  process.env.DATABASE_PASSWORD || ""
);
if (!DB) throw new Error("DATABASE is not set");

const DEMO_PASSWORD = "password123";
const users = [
  { nickname: "froggy", email: "froggy@example.com", croaks: ["Ribbit! Hello world", "Lily pads are cozy"] },
  { nickname: "toad", email: "toad@example.com", croaks: ["Rain day = best day", "Who wants flies?"] },
  { nickname: "newt", email: "newt@example.com", croaks: ["First croak ever!"] },
];

await mongoose.connect(DB);

if ((await User.countDocuments()) > 0) {
  console.log("Seed: database already has users, skipping.");
} else {
  for (const u of users) {
    const user = await User.create({
      nickname: u.nickname,
      email: u.email,
      password: DEMO_PASSWORD,
      passwordConfirm: DEMO_PASSWORD,
    });
    for (const text of u.croaks) {
      const croak = await Croak.create({ author: user._id, text });
      user.croaks.push(croak._id);
    }
    await User.findByIdAndUpdate(user._id, { croaks: user.croaks });
  }
  console.log(
    `Seed: created ${users.length} users (password "${DEMO_PASSWORD}") and their croaks.`
  );
}

await mongoose.disconnect();
