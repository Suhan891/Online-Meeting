import { Server } from "socket.io";

let connections = {};
let messages = {};
let timeOnline = {};

export const connectToSocket = (server)=>{
    const io = new Server(server,{
        cors:{
            origin: "*",
            methods: ["GET","POST"],
            allowedHeaders: ["*"],
            credentials: true
        }
    });

    io.on("connection",(socket)=>{

        socket.on("join-call",(path)=>{
            if(connections[path] == undefined){
                connections[path] = [];
            }
            connections[path].push(socket.id);

            timeOnline[socket.id] = new Date();

            // connections[path].forEach(elem =>{
            //     io.to(elem)
            // })
            for (let a = 0; a < connections[path].length; a++) {
                io.to(connections[path][a]).emit("user-joined", socket.id, connections[path]);
                
            }

            
            if(connections[path] != undefined){
                for(let i=0; i<connections[path].length; i++){  // To get Notified whenever client gets reply or message from other clients
                    io.to(socket.id).emit("chat-message", messages[path][i]["data"], messages[path][i]["sender"], messages[path][i]["socket-id-sender"])
                }
            }
        })

        socket.on("chat-message",(data,sender)=>{

            const [matchingRoom, found] = Object.entries(connections)
                .reduce(([room,isFound],[roomKey,roomValue])=>{

                    if(!isFound && roomValue.includes(socket.id)){
                        return [roomKey,true];
                    }
                    return [room,isFound];
                },['',false]);

                if(found == true){
                    if(messages[matchingRoom] == undefined){
                        messages[matchingRoom] = [];
                    }

                    messages[matchingRoom].push({"data": data, "sender": sender, "socket-id-sender": socket.id});  // Whose id would be arising
                    console.log("message",key,":",sender,data);
                    
                    messages[matchingRoom].forEach(elem =>{
                        io.to(elem).emit("chat-message",data,sender,socket.id);
                    })
                }
        })

        socket.on("disconnect",()=>{

            var diffTime = Math.abs(timeOnline[socket.id] - new Date)

            var key;

            for([k,v] of JSON.parse(JSON.stringify(Object.entries(connections)))){
                for(let a=0; a < v.length; a++){
                    if(v[a] == socket.id){

                        key = k;

                        for(let a=0; a < connections[key].length; a++){
                            io.to(connections[key][a]).emit("user-left", socket.id);
                        }

                        let index = connections[key].indexOf(socket.id);

                        connections[key].splice(index,1);  // Removing specific index 1 time
                        if(connections[key].length == 0){
                            delete connections[key]
                        }
                    }
                }
            }
        })
    })

    return io;
}
