import express from "express";
import bidContainer from "../container/bidContainer.js";
import { protect } from "../middleware/auth.js";
import { requireRole } from "../middleware/requiredRole.js";
import { ROLES } from "../utils/roles.js";
const { bidController } = bidContainer.cradle;
const router = express.Router();

router
  .route("/submit")
  .post(
    protect,
    requireRole(ROLES.INSPECTOR),
    bidController.submitBid.bind(bidController)
  );

export default router;
