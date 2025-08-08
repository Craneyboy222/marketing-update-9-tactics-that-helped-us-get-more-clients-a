/* Analytics utilities */
import { Analytics } from 'google-analytics';

export const trackEvent = (category: string, action: string, label: string, value?: number): void => {
  try {
    Analytics.event({ category, action, label, value });
  } catch (error) {
    console.error('Error in trackEvent:', error);
    throw new Error('Failed to track event');
  }
};

export const trackPageView = (url: string): void => {
  try {
    Analytics.pageview(url);
  } catch (error) {
    console.error('Error in trackPageView:', error);
    throw new Error('Failed to track page view');
  }
};
