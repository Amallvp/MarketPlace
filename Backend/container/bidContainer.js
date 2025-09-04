import { createContainer,asClass } from "awilix";
import bidController  from "../controller/bidController.js";
import  bidService  from "../service/bidService.js";
import bidDao from "../dao/bidDao.js";

const bidContainer = createContainer();

bidContainer.register({
bidDao: asClass(bidDao),
bidService: asClass(bidService),
bidController: asClass(bidController)

})

export default bidContainer