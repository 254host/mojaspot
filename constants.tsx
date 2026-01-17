
import { Package } from './types';

export const PACKAGES: Package[] = [
  { id: '1', name: '1 Hour Express', duration: '1h', price: 10, speed: '5Mbps', type: 'HOTSPOT' },
  { id: '2', name: 'Daily Unlimited', duration: '24h', price: 50, speed: '10Mbps', type: 'HOTSPOT' },
  { id: '3', name: 'Weekly Heavy', duration: '7d', price: 250, speed: '15Mbps', type: 'HOTSPOT' },
  { id: '4', name: 'Monthly Home', duration: '30d', price: 2500, speed: '20Mbps', type: 'PPPOE' },
  { id: '5', name: 'Monthly Premium', duration: '30d', price: 4500, speed: '50Mbps', type: 'PPPOE' },
];

export const MIKROTIK_COMMANDS = {
  ADD_HOTSPOT_USER: (user: string, pass: string, profile: string) => `/ip hotspot user add name=${user} password=${pass} profile=${profile}`,
  ADD_PPPOE_USER: (user: string, pass: string, profile: string) => `/ppp secret add name=${user} password=${pass} profile=${profile} service=pppoe`,
  ADD_USER_PROFILE: (name: string, rateLimit: string, sessionTimeout: string) => `/ip hotspot user profile add name="${name}" rate-limit="${rateLimit}" session-timeout="${sessionTimeout}"`,
};
