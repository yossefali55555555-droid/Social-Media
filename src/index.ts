import express, { type NextFunction, type Request, type Response } from "express"
import userrouter, { userRoutes } from "./modules/usermodule/user.controller.js"
import { Dbconnection } from "./DB/mongodb.connection.js"
import { PORT } from "./config/config.js"
import { redisconn } from "./DB/redis.connection.js"
import { usermodel } from "./DB/models/user.model.js"
import type { IError } from "./utils/error.handle.js"
import postrouter from "./modules/postmodule/post.controller.js"
import { postRoutes } from "./modules/postmodule/post.controller.js"
import commentrouter, { commentRoutes } from "./modules/commentmodule/comment.controller.js"
import { graphql, GraphQLObjectType, GraphQLSchema, GraphQLString } from "graphql"
import { createHandler } from "graphql-http/lib/use/express"
const app = express()
app.use(express.json())
await Dbconnection()
app.use((req:Request,res:Response,next:NextFunction)=>{
    res.success = (data,message="success")=>{
        res.status(200).json({
            success:true,
            message,
            data
        })
    }
        next()
})
app.use(userRoutes.base,userrouter)
app.use(postRoutes.base,postrouter)
app.use(commentRoutes.base,commentrouter)
app.use("/uploads",express.static("./uploads"))
app.use((err:IError,req:Request,res:Response,next:NextFunction)=>{
    const status = err?.status || 500
    res.status(status).json({
        msg:err.message,
        code:err.status
    })
})


const schema = new GraphQLSchema({
    query:new GraphQLObjectType({
        name :"Query",
        fields:{
            hello:{
                type:GraphQLString,
                resolve:()=>{
                    return "hello"
                }
            },
            name:{
                type:GraphQLString,
                resolve:()=>{
                    return "your name "
                }
            },
            xyz :{
                type:GraphQLString,
                resolve:()=>{
                    return "good"
                }
            }
        }
    }),
    mutation:new GraphQLObjectType({
        name:"bla",
        fields:{
            hello:{
                type:GraphQLString,
                resolve:()=>{
                    return "sfad"
                }
            }
        }
    })
})
app.all("/graphQl", createHandler({ schema }))


app.listen(PORT,()=>{
    console.log("the server connected")
})