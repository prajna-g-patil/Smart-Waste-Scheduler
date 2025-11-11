const CronJob = require('cron').CronJob;
const Bin = require('../models/Bin');

function startScheduler() {
  const job = new CronJob('*/5 * * * *', async () => {
    try {
      const criticalBins = await Bin.find({ fillLevel: { $gte: 80 }});
      if (criticalBins.length) {
        console.log('Bins needing service:', criticalBins.length);
        // TODO: create job documents, send notifications, etc.
      }
    } catch (err) {
      console.error('Scheduler error', err);
    }
  });
  job.start();
}

module.exports = { startScheduler };
