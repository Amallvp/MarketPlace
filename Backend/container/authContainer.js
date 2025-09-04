import { createContainer,asClass } from "awilix";
import  authController from "../controller/authController.js";
import  authService  from "../service/authService.js";
// import authDao from "../dao/authDao.js";

const authContainer = createContainer();

authContainer.register({
// authDao: asClass(authDao),
authService: asClass(authService),
authController: asClass(authController)

})

export default authContainer