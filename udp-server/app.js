import dgram from "node:dgram"

const socket = dgram.createSocket("udp4")

socket.on("message",(message,remoteAddress)=>{
    console.log(message.toString())
    console.log(remoteAddress)
})

socket.send("hello",4000,"10.128.92.14",()=>{
    console.log("Data send to mobile")
})

// socket.bind({port:3000},()=>{
//     console.log("listening", socket.address())
// })

// 10.128.92.14