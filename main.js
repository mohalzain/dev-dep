import express from 'express'



let server = express()




server.listen(3000,(err)=>{
    if (err) console.log(err)
    console.log(`server Running on ${3000}`)
})