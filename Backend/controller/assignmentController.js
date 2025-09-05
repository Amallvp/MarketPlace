class assignmentController {
  constructor({ assignmentService }) {
    this.assignmentService = assignmentService;
  }

  async bidAssignment(req, res) {
    try {
      return this.assignmentService.bidAssignment(req, res);
    } catch (error) {
      return res.status(constant.ERR_CODE).json({ message: error.message });
    }
  }
}

export default assignmentController;
