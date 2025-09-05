import express from "express";
import enquiryContainer from "../container/enquiryContainer.js";
import { protect } from "../middleware/auth.js";
import { requireRole } from "../middleware/requiredRole.js";
import { ROLES } from "../utils/roles.js";
const { enquiryController } = enquiryContainer.cradle;

const router = express.Router();


// Customer Routes  //

router
  .route("/create")
  .post(
    protect,
    requireRole(ROLES.CUSTOMER),
    enquiryController.createEnquiry.bind(enquiryController)
  );


  router
  .route("/myList")
  .get(
    protect,
    requireRole(ROLES.CUSTOMER),
    enquiryController.myEnquires.bind(enquiryController)
  );



// Inspector Routes  //

router
  .route("/allenquiries")
  .get(
    protect,
    requireRole(ROLES.INSPECTOR),
    enquiryController.getEnquires.bind(enquiryController)
  );


export default router;
