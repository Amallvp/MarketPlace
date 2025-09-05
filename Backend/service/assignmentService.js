import bid from "../models/bidModel.js";
import Enquiry from "../models/enquiryModel.js";
import User from "../models/userModel.js";
import { getIO } from "../socket/socket.js";
import constant from "../utils/constant.js";

class assignmentService {
  constructor({ assignmentDao, notificationDao }) {
    this.assignmentDao = assignmentDao;
    this.notificationDao = notificationDao;
  }

  async bidAssignment(req, res) {
    try {
      const customerId = req.user._id;

      const validCustomer = await User.findById(customerId);
      if (!validCustomer) {
        return res
          .status(constant.BAD_REQUEST)
          .json({ message: "Customer not found." });
      }

      const { bidId } = req.params;

      if (!bidId) {
        return res
          .status(constant.BAD_REQUEST)
          .json({ message: constant.MISSINGMANDATS });
      }

      const validBid = await bid.findById(bidId);
      if (!validBid) {
        return res
          .status(constant.BAD_REQUEST)
          .json({ message: "Bid not found." });
      }

      console.log(validBid);

      const validEnquiry = await Enquiry.findById(validBid.enquiryId);
      if (!validEnquiry) {
        return res
          .status(constant.BAD_REQUEST)
          .json({ message: "Enquiry not found." });
      }

      await Enquiry.findByIdAndUpdate(validBid.enquiryId, {
        status: "assigned",
      });

      await bid.findByIdAndUpdate(bidId, {
        status: "accepted",
      });

      const result = await this.assignmentDao.bidAssignment(
        bidId,
        customerId,
        validBid.enquiryId,
        validBid.inspector
      );

      await this.notificationDao.createNotification({
        user: validBid.inspector,
        type: "BID ACCEPTED.ENQUIRY ASSIGNED",
        data: {
          enquiryId: validBid.enquiryId,
          inspectorId: validBid.inspector,
          customerId: customerId,
          bidId: bidId,
          amount: validBid.amount,
          message: validBid.message,
          status: validBid.status,
          location: validEnquiry.location,
          commodityName: validEnquiry.commodityName,
          commodityType: validEnquiry.commodityType,
          volume: validEnquiry.volume,
          inspectionType: validEnquiry.inspectionType,
          preferredDate: validEnquiry.preferredDate,
        },
      });

      const io = getIO();

      io.emit("notification:enquiryAssigned", {
        type: "BID ACCEPTED.ENQUIRY ASSIGNED",
        message: `Enquiry Assignned to ${validBid.inspector.name}`,
        data: {
          enquiryId: validBid.enquiryId,
          inspectorId: validBid.inspector,
          customerId: customerId,
          bidId: bidId,
          amount: validBid.amount,
          message: validBid.message,
          status: validBid.status,
        },
      });

      return res
        .status(constant.SUCCESS_CODE)
        .json({
          message: "Bid Assigned to Inspector Successfully",
          Data: result,
        });
    } catch (error) {
      return res.status(constant.ERR_CODE).json({ message: error.message });
    }
  }
}

export default assignmentService;
