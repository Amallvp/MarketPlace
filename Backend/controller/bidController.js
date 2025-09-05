class bidController {
  constructor({ bidService }) {
    this.bidService = bidService;
  }

  async submitBid(req, res) {
    try {
      return this.bidService.submitBid(req, res);
    } catch (error) {
      return res.status(constant.ERR_CODE).json({ message: error.message });
    }
  }

  async getMyBids(req, res) {
    try {
      return this.bidService.getMyBids(req, res);
    } catch (error) {
      return res.status(constant.ERR_CODE).json({ message: error.message });
    }
  }

  async getAllBidsOfEnquiry(req, res) {
    try {
      return this.bidService.getAllBidsOfEnquiry(req, res);
    } catch (error) {
      return res.status(constant.ERR_CODE).json({ message: error.message });
    }
  }
}

export default bidController;
