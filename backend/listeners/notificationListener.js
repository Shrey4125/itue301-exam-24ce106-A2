const parcelEvents = require('../events/parcelEvents');

parcelEvents.on('parcel-booked', async ({ trackingId, destinationCity, customerEmail }) => {
  try {
    console.log(`[NOTIFY] start ${new Date().toISOString()} ${trackingId}`);
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log(`[NOTIFY] done ${new Date().toISOString()} ${trackingId} -> ${destinationCity} (${customerEmail})`);
  } catch (error) {
    console.error('[NOTIFY] listener error', error.message);
  }
});
