import { YouthProfile, MOCK_YOUTH_DATA } from "./mock-data";

const STORAGE_KEY = "buburay_youth_data";

// Initialize data if empty
if (!localStorage.getItem(STORAGE_KEY)) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_YOUTH_DATA));
}

const getStoredData = (): YouthProfile[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

const setStoredData = (data: YouthProfile[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const api = {
  getYouths: async (): Promise<YouthProfile[]> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return getStoredData();
  },

  getYouth: async (id: string): Promise<YouthProfile | undefined> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const data = getStoredData();
    return data.find((p) => p.id === id);
  },

  createYouth: async (profile: Omit<YouthProfile, "id" | "registeredAt">): Promise<YouthProfile> => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    const data = getStoredData();
    const newProfile: YouthProfile = {
      ...profile,
      id: Math.random().toString(36).substr(2, 9),
      registeredAt: new Date().toISOString(),
    };
    setStoredData([newProfile, ...data]);
    return newProfile;
  },

  updateYouth: async (id: string, updates: Partial<YouthProfile>): Promise<YouthProfile> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const data = getStoredData();
    const index = data.findIndex((p) => p.id === id);
    if (index === -1) throw new Error("Profile not found");
    
    const updatedProfile = { ...data[index], ...updates };
    data[index] = updatedProfile;
    setStoredData(data);
    return updatedProfile;
  },

  deleteYouth: async (id: string): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const data = getStoredData();
    setStoredData(data.filter((p) => p.id !== id));
  },
};
