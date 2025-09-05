import User from "../models/userModel.js";
import { getIO } from "../socket/socket.js";
import constant from "../utils/constant.js";

class enquiryService {
  constructor({ enquiryDao, notificationDao }) {
    this.enquiryDao = enquiryDao;
    this.notificationDao = notificationDao;
  }

  async createEnquiry(req, res) {
    try {
      const requiredFields = [
        "location",
        "commodityName",
        "commodityType",
        "volume",
        "inspectionType",
        "preferredDate",
      ];
      for (const field of requiredFields) {
        if (!req.body[field]) {
          return res
            .status(constant.BAD_REQUEST)
            .json({ message: `${field} is required.` });
        }
      }

      const enquiryData = { ...req.body, customerId: req.user._id };

      const enquiry = await this.enquiryDao.createEnquiry(enquiryData);

      const inspectors = await User.find({ role: "inspector" }, "_id");

      for (const inspector of inspectors) {
        await this.notificationDao.createNotification({
          user: inspector._id,
          type: "NEW_ENQUIRY",
          data: {
            enquiryId: enquiry._id,
            commodityName: enquiry.commodityName,
            commodityType: enquiry.commodityType,
            volume: enquiry.volume,
            inspectionType: enquiry.inspectionType,
            budgetMin: enquiry.budgetMin,
            budgetMax: enquiry.budgetMax,
            preferredDate: enquiry.preferredDate,
            customerId: enquiry.customerId,
            location: enquiry.location,
          },
        });
      }

      const io = getIO();
      io.emit("notification:newEnquiry", {
        type: "NEW_ENQUIRY",
        message: `New enquiry posted for ${enquiry.commodityName}`,
        enquiryId: enquiry._id,
      });

      return res
        .status(constant.SUCCESS_CODE)
        .json({ message: "Enquiry created successfully", data: enquiry });
    } catch (error) {
      return res.status(constant.ERR_CODE).json({ message: error.message });
    }
  }

  async myEnquires(req, res) {
    const page = req.query.page ? parseInt(req.query.page) : 1;
    const limit = req.query.limit ? parseInt(req.query.limit) : 10;

    const customerId = req.user._id;
    const validCustomer = await User.findById(customerId);
    if (!validCustomer) {
      return res
        .status(constant.BAD_REQUEST)
        .json({ message: "Customer not found." });
    }

    const result = await this.enquiryDao.myEnquires(customerId, page, limit);

    return res.status(constant.SUCCESS_CODE).json(result);
  }

  async getEnquires(req, res) {
    const page = req.query.page ? parseInt(req.query.page) : 1;
    const limit = req.query.limit ? parseInt(req.query.limit) : 10;

    const filter = {};

    const result = await this.enquiryDao.getEnquires(filter, page, limit);
    return res.status(constant.SUCCESS_CODE).json(result);
  }
}

export default enquiryService;
