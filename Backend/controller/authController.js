import constant from "../utils/constant.js";

class authController {
  constructor({authService}) {
    this.authService = authService;
  }

  async register(req, res) {
    try {
      return this.authService.register(req, res);
    } catch (error) {
     return res.status(constant.ERR_CODE).json({ message: error.message });
    }
  }

  async Login(req, res) {
    try {
      return this.authService.login(req, res);
    } catch (error) {
     return res.status(constant.ERR_CODE).json({ message: error.message });
    }
  }




}

export default authController;
