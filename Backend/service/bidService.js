import Enquiry from "../models/enquiryModel.js";
import constant from "../utils/constant.js ";

class bidService {
  constructor({bidDao}) {
    this.bidDao = bidDao;
  }

  async submitBid(req, res) {
    try {
      const { amount, message } = req.body;
      const { enquiryId } = req.query

      if (!enquiryId) {
        throw new Error("Enquiry ID is required.");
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
      return res.status(constant.SUCCESS_CODE).json(bid);
    } catch (error) {
      throw error;
    }
  }
}

export default bidService;
