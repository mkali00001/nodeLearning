import { createReadStream, read, readSync } from "node:fs"
import net from "node:net"

const server = net.createServer((socket)=>{
    socket.write("HTTP/1.1\n\n")
    const readStream = createReadStream("video.zip")
    readStream.pipe(socket)
    readStream.on("end",()=>{
        console.log("File uploaded Successfully!")
    })

    socket.on("data",(chunk)=>{
        console.log(chunk.toString())
    })
    
    readStream.on("error", (err) => {
        console.error("File read error:", err)
        socket.end("Internal Server Error")
    })

    socket.on("error", (err) => {
        console.error("Socket error:", err)
    })

})


server.listen(4000,"0.0.0.0",()=>{
    console.log("server is listening on port 4000")
})