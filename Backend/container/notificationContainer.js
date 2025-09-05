import { createContainer, asClass } from "awilix";
import notificationController from "../controller/notificationController.js";
import notificationService from "../service/notificationService.js";
import notificationDao from "../dao/notificationDao.js";


const notificationContainer = createContainer();

notificationContainer.register({
    notificationDao: asClass(notificationDao),
    notificationService: asClass(notificationService),
    notificationController: asClass(notificationController),
});

export default notificationContainer;