import Bid from "../models/bidModel.js";

class bidDao {
  async submitBid(payload) {
    try {
      const bid = await Bid.create(payload);
      return bid;
    } catch (error) {
      throw error;
    }
  }

  async getMyBids(userId, page, limit) {
    try {
      const [data, total] = await Promise.all([
        Bid.find({ inspector: userId })
          .sort({ createdAt: -1 })
          .skip((page - 1) * limit)
          .limit(limit),
        Bid.countDocuments({ inspector: userId }),
      ]);

      return {
        data,
        page,
        totalPages: Math.ceil(total / limit),
        TouchList: total,
      };
    } catch (error) {
      throw error;
    }
  }

  async getAllBidsOfEnquiry(enquiryId) {
    const allBids = await Bid.find({ enquiryId })
      .populate({
        path: "inspector",
        select: "_id name email role",
      })
      .populate({
        path: "enquiryId",
        select: "commodityName location inspectionType budgetMin budgetMax", 
      });
    return allBids;
  }
}

export default bidDao;
