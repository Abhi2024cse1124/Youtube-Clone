
import mongoose from "mongoose";
import dotenv from "dotenv";
import { Video } from "../models/Video.model.js";
import User from "../models/User.model.js";
import Channel from "../models/Channel.model.js";

dotenv.config();

async function seed() {
try {
await mongoose.connect(process.env.MONGODB_URI);
console.log("✅ MongoDB connected for seeding...");

// Clean old data
await Video.deleteMany({});
await Channel.deleteMany({});
await User.deleteMany({});

// 1. Create a demo user
const user = await User.create({
    username: "testuser",
    email: "test@example.com",
    password: "hashedpassword123", // yahan bcrypt hash use karna better hai
    avatar: "",
});

// 2. Create a demo channel for that user
const channel = await Channel.create({
    channelName: "Demo Channel",
    handle: "demo_channel",
    owner: user._id,
    description: "This is a demo channel",
    avatar: "",
    channelBanner: "",
});

// Update user with this channel
user.channels.push(channel._id);
user.activeChannelId = channel._id;
await user.save();

// 3. Create sample videos linked to this channel + user
const sampleVideos = [
    {
    title: "Learn React in 30 Minutes",
    description: "Quick crash course on React",
    category: ["Programming"],
    thumbnail: "https://picsum.photos/480/360?random=1",
    video: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
    handle: channel.handle,
    avatar: channel.avatar,
    channelName: channel.channelName,
    channelId: channel._id,
    uploader: user._id,
    },
    {
    title: "Node.js Tutorial",
    description: "Beginner's guide to Node.js",
    category: ["Full Stack"],
    thumbnail: "https://picsum.photos/480/360?random=2",
    video: "https://sample-videos.com/video123/mp4/720/sample-5s.mp4",
    handle: channel.handle,
    avatar: channel.avatar,
    channelName: channel.channelName,
    channelId: channel._id,
    uploader: user._id,
    },
    {
    title: "MongoDB Basics",
    description: "Introduction to MongoDB",
    category: ["Database"],
    thumbnail:"https://i.ytimg.com/vi/_h7Pc1woq-I/hqdefault.jpg?sqp=-oaymwEnCPYBEIoBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCmdqbByN_1vRmscr5EKrotG5jYLQ",
    video:  "https://www.youtube.com/embed/_h7Pc1woq-I",
    handle: channel.handle,
    avatar: channel.avatar,
    channelName: channel.channelName,
    channelId: channel._id,
    uploader: user._id,
    },
    
];

const videos = await Video.insertMany(sampleVideos);

// Add videos to channel
channel.videos.push(...videos.map((v) => v._id));
await channel.save();

console.log("🎬 Sample user, channel, and videos inserted!");
process.exit();
} catch (err) {
console.error("❌ Error seeding DB:", err);
process.exit(1);
}
}

seed();


