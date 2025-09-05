import Enquiry from "../models/enquiryModel.js";
import { getIO } from "../socket/socket.js";
import constant from "../utils/constant.js ";

class bidService {
  constructor({ bidDao, notificationDao }) {
    this.bidDao = bidDao;
    this.notificationDao = notificationDao;
  }

  async getMyBids(req, res) {
    try {
      const userId = req.user._id;

      console.log(userId);

      if (!userId) {
        return res
          .status(constant.BAD_REQUEST)
          .json({ message: constant.MISSINGMANDATS });
      }

      const page = req.query.page ? parseInt(req.query.page) : 1;
      const limit = req.query.limit ? parseInt(req.query.limit) : 10;

      const result = await this.bidDao.getMyBids(userId, page, limit);
      return res.status(constant.SUCCESS_CODE).json(result);
    } catch (error) {
      return res.status(constant.ERR_CODE).json({ message: error.message });
    }
  }

  async submitBid(req, res) {
    try {
      const { amount, message } = req.body;
      const { enquiryId } = req.query;

      if (!enquiryId) {
        return res
          .status(constant.BAD_REQUEST)
          .json({ message: "Enquiry ID is required." });
      }

      if (!amount || !message) {
        throw new Error("All fields are required.");
      }

      const enquiry = await Enquiry.findById(enquiryId);
      if (!enquiry) {
        throw new Error("Enquiry not found.");
      }

      const payload = {
        enquiryId,
        inspector: req.user._id,
        amount,
        message,
      };

      const bid = await this.bidDao.submitBid(payload);

      await this.notificationDao.createNotification({
        user: enquiry.customerId,
        type: "NEW BID For ENQUIRY",
        data: {
          bidId: bid._id,
          enquiryId: enquiry._id,
          amount: bid.amount,
          message: bid.message,
          status: bid.status,
          inspector: bid.inspector,
          createdAt: bid.createdAt,
        },
      });

      const io = getIO();
      io.emit("notification:newBid", {
        type: "NEW BID FOR ENQUIRY",
        message: `New bid for enquiry: ${enquiry._id} by Inspector: ${req.user._id}`,
        enquiryId: enquiry._id,
        inspectorId: req.user._id,
      });

      return res
        .status(constant.SUCCESS_CODE)
        .json({ message: "Bid submitted successfully", Data: bid });
    } catch (error) {
      throw error;
    }
  }

  async getAllBidsOfEnquiry(req, res) {
    const { enquiryId } = req.params;

    if (!enquiryId) {
      return res
        .status(constant.BAD_REQUEST)
        .json({ message: "Enquiry ID is required." });
    }

    const bids = await this.bidDao.getAllBidsOfEnquiry(enquiryId);

    return res.status(constant.SUCCESS_CODE).json(bids);
  }
}

export default bidService;
