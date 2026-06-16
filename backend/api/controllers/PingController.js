module.exports = {
  ping: async function (req, res) {
    try {
      const log = await PingLog.create({ message: 'pong' }).fetch();

      return res.status(200).json({
        err: 200,
        message: 'pong',
        data: {
          id: log.id,
        },
      });
    } catch (error) {
      return res.status(200).json({
        err: 500,
        message: 'MongoDB connection failed',
        data: {
          detail: error.message,
        },
      });
    }
  },
};
