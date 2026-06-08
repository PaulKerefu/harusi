import { create } from 'zustand';

type VendorState = {
  enabled: boolean;
};

export const useVendorStore = create<VendorState>(() => ({
  enabled: false
}));

