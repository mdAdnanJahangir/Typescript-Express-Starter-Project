import express from 'express';;
import {Express} from 'express';


import {serverConfig} from './config'
import helloRouter from './routers/hello.router';

const app :Express = express();

// regestering all the router and the routes to the app server object 
app.use('/hello',helloRouter)




app.listen(serverConfig.PORT,() => {
 console.log(`Server is running on port ${serverConfig.PORT}`);

})

