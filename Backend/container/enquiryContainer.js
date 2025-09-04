import { createContainer,asClass } from "awilix";
import enquiryController from "../controller/enquiryController.js";
import enquiryService from "../service/enquiryService.js";
import enquiryDao from "../dao/enquiryDao.js";

const enquiryContainer = createContainer();

enquiryContainer.register({
enquiryDao: asClass(enquiryDao),
enquiryService: asClass(enquiryService),
enquiryController: asClass(enquiryController)

})

export default enquiryContainer