// No mail provider is wired in yet, so a reminder only goes to the log. The sending belongs here; `to` holds the address.
export const sendReminderEmail = async ({ type, subscription }) => {
	console.log(`Reminder (${type}): ${subscription.name} renews on ${new Date(subscription.renewalDate).toDateString()}`);
};
