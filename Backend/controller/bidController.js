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
}

export default bidController;
