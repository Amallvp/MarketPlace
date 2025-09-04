import express from "express";
import enquiryContainer from "../container/enquiryContainer.js";
import { protect } from "../middleware/auth.js";
import { requireRole } from "../middleware/requiredRole.js";
import { ROLES } from "../utils/roles.js";
const { enquiryController } = enquiryContainer.cradle;

const router = express.Router();

router
  .route("/create")
  .post(
    protect,
    requireRole(ROLES.CUSTOMER),
    enquiryController.createEnquiry.bind(enquiryController)
  );

export default router;
