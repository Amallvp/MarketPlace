class notificationService {
  constructor({ notificationDao }) {
    this.notificationDao = notificationDao;
  }

  async createAndSend(userId, type, message, enquiryId) {
    const notification = await this.notificationDao.createNotification({
      userId,
      type,
      message,
      enquiryId,
    });

    const io = getIO();
    io.to(userId.toString()).emit("notification:new", notification);

    return notification;
  }
}

export default notificationService;
