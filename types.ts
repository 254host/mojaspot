
export type Package = {
  id: string;
  name: string;
  duration: string;
  price: number;
  speed: string;
  type: 'HOTSPOT' | 'PPPOE';
};

export type UserSession = {
  id: string;
  username: string;
  packageId: string;
  startTime: number;
  expiryTime: number;
  dataUsed: number; // in MB
  status: 'ACTIVE' | 'EXPIRED' | 'PENDING_PAYMENT';
};

export type Transaction = {
  id: string;
  amount: number;
  phone: string;
  reference: string;
  timestamp: number;
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
};

export type AppMode = 'PORTAL' | 'USER_DASHBOARD' | 'ADMIN_DASHBOARD' | 'LOGIN';
