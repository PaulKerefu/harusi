import { create } from 'zustand';
import { Contributor } from '@/types';

type ContributorState = {
  contributors: Contributor[];
  addContributor: (contributor: Contributor) => void;
  summary: () => { pledged: number; paid: number; deficit: number };
};

export const useContributorStore = create<ContributorState>((set, get) => ({
  contributors: [
    {
      id: 'demo-1',
      name: 'Asha Mrema',
      phone: '+255700000001',
      tier: 'Double',
      pledged: 100000,
      paid: 50000
    }
  ],
  addContributor: (contributor) =>
    set((state) => ({ contributors: [contributor, ...state.contributors] })),
  summary: () => {
    const contributors = get().contributors;
    const pledged = contributors.reduce((sum, item) => sum + item.pledged, 0);
    const paid = contributors.reduce((sum, item) => sum + item.paid, 0);

    return { pledged, paid, deficit: Math.max(pledged - paid, 0) };
  }
}));

