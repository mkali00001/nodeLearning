import net from "node:net"

const server = net.createServer()

const clientList = []

process.stdin.on("data",(chunk)=>{
    clientList.forEach((client)=>{
        client.write(chunk)
    })
})

server.listen(4000, "0.0.0.0", () => {
    console.log(`Listening on port 4000`)
})

server.on("connection", (socket) => {
    clientList.push(socket)
    console.log(clientList.length)
    socket.on("data", (data) => {
        console.log(data.toString())
    })

    socket.on('close', () => {
        console.log(`${socket.remoteAddress}, ${socket.remoteFamily}, ${socket.remotePort} has disconnected`)
    })
    console.log("connected : ", socket.remoteAddress)

    socket.on("error",(err)=>{
        console.log("Client Lost", err.message)
    })
})

//  10.128.92.253