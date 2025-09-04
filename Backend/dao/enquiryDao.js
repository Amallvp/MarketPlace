import Enquiry from "../models/enquiryModel.js";

class enquiryDao {
  async createEnquiry(enquiryData) {
    try {
      const enquiry = await Enquiry.create(enquiryData);
      return enquiry;
    } catch (error) {
      throw error;
    }
  }
}

export default enquiryDao;
