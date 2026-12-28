import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { serve } = require('@upstash/workflow/express');
import Subscription from '../models/subscription.model.js';
import { sendReminderEmail } from '../utils/send-email.js';

const REMINDERS = [7, 5, 2, 1];

export const sendReminders = serve(async (context) => {
	const { subscriptionId } = context.requestPayload;
	const subscription = await fetchSubscription(context, subscriptionId);

	if (!subscription || subscription.status !== 'active') return;

	const renewalDate = new Date(subscription.renewalDate);

	if (renewalDate < new Date()) {
		console.log(`Renewal date has passed for subscription ${subscriptionId}. Stopping workflow.`);
		return;
	}

	for (const daysBefore of REMINDERS) {
		const reminderDate = new Date(renewalDate);
		reminderDate.setDate(reminderDate.getDate() - daysBefore);

		if (reminderDate > new Date()) {
			await sleepUntilReminder(context, `Reminder ${daysBefore} days before`, reminderDate);
		}

		if (new Date().toDateString() === reminderDate.toDateString()) {
			await triggerReminder(context, `${daysBefore} days before reminder`, subscription);
		}
	}
});

const fetchSubscription = async (context, subscriptionId) => {
	return await context.run('get subscription', async () => {
		return Subscription.findById(subscriptionId).populate('user', 'name email');
	});
};

const sleepUntilReminder = async (context, label, date) => {
	console.log(`Sleeping until ${label} reminder at ${date}`);
	await context.sleepUntil(label, date);
};

const triggerReminder = async (context, label, subscription) => {
	return await context.run(label, async () => {
		console.log(`Triggering ${label} reminder`);

		await sendReminderEmail({
			to: subscription.user.email,
			type: label,
			subscription,
		});
	});
};
