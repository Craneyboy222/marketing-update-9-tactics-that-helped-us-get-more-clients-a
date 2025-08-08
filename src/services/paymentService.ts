import Stripe from 'stripe';

const stripe = new Stripe('your_stripe_secret_key', { apiVersion: '2020-08-27' });

export class PaymentService {
  async createSubscription(customerId: string, planId: string) {
    try {
      const subscription = await stripe.subscriptions.create({
        customer: customerId,
        items: [{ plan: planId }],
      });
      return subscription;
    } catch (error) {
      console.error('Error creating subscription:', error);
      throw new Error('Error creating subscription');
    }
  }

  async handleWebhook(event: Stripe.Event) {
    try {
      switch (event.type) {
        case 'invoice.payment_succeeded':
          console.log('Payment succeeded:', event.data.object);
          break;
        default:
          console.log('Unhandled event type:', event.type);
      }
    } catch (error) {
      console.error('Error handling webhook:', error);
    }
  }
}