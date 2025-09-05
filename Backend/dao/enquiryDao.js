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

  async getEnquires(filter, page, limit) {
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      Enquiry.find({ status: "open", ...filter })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Enquiry.countDocuments({ status: "open", ...filter }),
    ]);

    return {
      data,
      page,
      totalPages: Math.ceil(total / limit),
      TouchList: total,
    };
  }

  async myEnquires(customerId, page, limit) {
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      Enquiry.find({ customerId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Enquiry.countDocuments({ customerId }),
    ]);

    return {
      data,
      page,
      totalPages: Math.ceil(total / limit),
      TouchList: total,
    };
  }
}

export default enquiryDao;
