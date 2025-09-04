import constant from "../utils/constant.js";

class enquiryService {
  constructor({enquiryDao}) {
    this.enquiryDao = enquiryDao;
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

      return res.status(constant.SUCCESS_CODE).json(enquiry);
    } catch (error) {
      return res.status(constant.ERR_CODE).json({ message: error.message });
    }
  }
}

export default enquiryService;