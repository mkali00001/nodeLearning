import net from "node:net"

const client = net.createConnection({ port: 4000, host: "10.128.92.253" })

process.stdin.on("data",(chunk)=>{
    client.write(chunk)
})

client.on("data",(chunk)=>{
    console.log(chunk.toString())
})

client.on("error",(err)=>{
    console.log(`Server Lost ${err.message}`)
})