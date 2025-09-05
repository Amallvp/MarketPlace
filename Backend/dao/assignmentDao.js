import Assignment from "../models/assignmentModel.js";

class assignmentDao {
  async bidAssignment(bidId, customerId, enquiryId, inspector) {
    try {
      const assignment = await Assignment.create({
        bid: bidId,
        customer: customerId,
        enquiry: enquiryId,
        inspector: inspector,
      });
      return assignment;
    } catch (error) {
      throw error;
    }
  }
}

export default assignmentDao;
