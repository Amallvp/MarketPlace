import express from "express";
import assignmentContainer from "../container/assignmentContainer.js";
import { protect } from "../middleware/auth.js";
import { requireRole } from "../middleware/requiredRole.js";
import { ROLES } from "../utils/roles.js";

const { assignmentController } = assignmentContainer.cradle;

const router = express.Router();


router.route("/:bidId").post(protect,requireRole(ROLES.CUSTOMER),assignmentController.bidAssignment.bind(assignmentController));



export default router;