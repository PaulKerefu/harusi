export type Role = 'admin' | 'member' | 'vendor';

export type Tone = 'neutral' | 'christian' | 'muslim';

export type Session = {
  token: string;
  userId: string;
  phone: string;
  role: Role;
};

export type ContributionTier = {
  id: string;
  name: 'Single' | 'Double' | 'VIP' | 'Custom';
  amount: number;
};

export type Contributor = {
  id: string;
  name: string;
  phone: string;
  tier: ContributionTier['name'];
  pledged: number;
  paid: number;
};

