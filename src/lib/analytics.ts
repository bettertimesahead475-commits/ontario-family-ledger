/**
 * Simple Analytics Service
 * In a production environment, this would send data to a service like Google Analytics or Mixpanel.
 */

type EventName = 
  | 'page_view' 
  | 'phase_switch' 
  | 'task_completed' 
  | 'task_uncompleted' 
  | 'access_attempt' 
  | 'cta_click';

interface AnalyticsPayload {
  category: string;
  action: string;
  label?: string;
  value?: number;
  [key: string]: any;
}

export const trackEvent = (name: EventName, payload: AnalyticsPayload) => {
  const log = () => {
    // For development testing, we log to console
    console.log(`[Analytics] ${name.toUpperCase()}:`, payload);
  };

  if ('requestIdleCallback' in window) {
    (window as any).requestIdleCallback(log);
  } else {
    setTimeout(log, 0);
  }
};

export const analytics = {
  pageView: (page: string) => 
    trackEvent('page_view', { category: 'Navigation', action: 'Load', label: page }),
    
  phaseSwitch: (from: string, to: string) => 
    trackEvent('phase_switch', { category: 'Interaction', action: 'Tab Switch', from, to }),
    
  taskToggle: (id: string, isDone: boolean) => 
    trackEvent(isDone ? 'task_completed' : 'task_uncompleted', { category: 'Progress', action: 'Toggle', label: id }),
    
  accessAttempt: (success: boolean) => 
    trackEvent('access_attempt', { category: 'Auth', action: 'Unlock', label: success ? 'Success' : 'Failure' }),
    
  ctaClick: (buttonName: string) => 
    trackEvent('cta_click', { category: 'Conversion', action: 'Click', label: buttonName })
};
