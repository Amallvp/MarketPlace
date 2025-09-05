import Notification from "../models/notificationModel.js";

class notificationDao {
  async createNotification(notificationData) {
    try {
      return await Notification.create(notificationData);
    } catch (error) {
      throw error;
    }
  }
}

export default notificationDao;