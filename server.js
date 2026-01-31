const express = require('express')

const server = express()

const router = require("./Routers/router");
const port = 4000

/*function middleware (req,res,next){
    next()
}
*/
server.use(router)
  /*
  1. Application Level middleware
  2 Third Party M
  3. Built-in M
  4. Router Level M
  5. Error Handling M

  CRUDE

  get
  put
  post
  delete

  */


server.listen(port,()=>{
    console.log(`Server is listening on port ${port}`)
})
