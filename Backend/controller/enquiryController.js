import constant from "../utils/constant.js";

 class enquiryController {
  constructor({enquiryService}) {
    this.enquiryService = enquiryService;
  }

  async createEnquiry(req, res) {
    try {
      return this.enquiryService.createEnquiry(req, res);
    } catch (error) {
      return res.status(constant.ERR_CODE).json({ message: error.message });
    }
  }
}

export default enquiryController