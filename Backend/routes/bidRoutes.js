import express from "express";
import bidContainer from "../container/bidContainer.js";
import { protect } from "../middleware/auth.js";
import { requireRole } from "../middleware/requiredRole.js";
import { ROLES } from "../utils/roles.js";
const { bidController } = bidContainer.cradle;
const router = express.Router();

router
  .route("/my")
  .get(
    protect,
    requireRole(ROLES.INSPECTOR),
    bidController.getMyBids.bind(bidController)
  );

router
  .route("/submit")
  .post(
    protect,
    requireRole(ROLES.INSPECTOR),
    bidController.submitBid.bind(bidController)
  );

router
  .route("/:enquiryId")
  .get(
    protect,
    requireRole(ROLES.CUSTOMER),
    bidController.getAllBidsOfEnquiry.bind(bidController)
  );

export default router;
