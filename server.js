const express = require("express");
const mongoose = require("mongoose");
const http = require("http");
const socketIo = require("socket.io");
const cors = require("cors");

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/chatapp")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
    res.send("Server Running");
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});




const Message = require("./models/Message");

io.on("connection", (socket) => {

    console.log("User connected");

    socket.on("chat message", async (msg) => {

        const message = new Message({
            username: "User",
            message: msg
        });

        await message.save();

        io.emit("chat message", msg);
    });

    socket.on("disconnect", () => {
        console.log("User disconnected");
    });

});
