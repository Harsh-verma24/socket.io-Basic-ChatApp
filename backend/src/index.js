import express from "express"
import dotenv from"dotenv"
import {createServer} from "http"
import {Server} from "socket.io"


dotenv.config()

const app = express();
const server = createServer(app);
const io = new Server(server,{
    cors:{
        origin:"*"
    }
});

io.on("connection",(socket)=>{
    socket.on("chat",(payload)=>{
        console.log(`msg is :: ${payload}`)
        socket.emit("chat",payload)
        io.emit("chat",{user:socket.id,chat:payload})
    })
})

server.listen(process.env.PORT,()=>{
    console.log(`server is running at port::${process.env.PORT}`)
})