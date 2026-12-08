import express from'express'
import { helloHandler } from '../controllers/hello.controller';

const helloRouter = express.Router();

helloRouter.get('/',helloHandler)

export default helloRouter;