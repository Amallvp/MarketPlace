import { createContainer, asClass } from "awilix";
import assignmentController from "../controller/assignmentController.js";
import assignmentService from "../service/assignmentService.js";
import assignmentDao from "../dao/assignmentDao.js";
import notificationDao from "../dao/notificationDao.js";

const assignmentContainer = createContainer();

assignmentContainer.register({
  assignmentDao: asClass(assignmentDao),
  assignmentService: asClass(assignmentService),
  assignmentController: asClass(assignmentController),
  notificationDao: asClass(notificationDao),
});

export default assignmentContainer;
