import bidModel from "../models/bidModel.js";

class bidDao {
  async submitBid(payload) {
    try {
      const bid = await bidModel.create(payload);
      return bid;
    } catch (error) {
      throw error;
    }
  }
}

export default bidDao