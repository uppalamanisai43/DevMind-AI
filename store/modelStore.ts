import { create } from "zustand";

interface ModelStore {
  currentModel: string;
  setModel: (model: string) => void;
}

export const useModelStore = create<ModelStore>((set) => ({
  currentModel: "claude",
  setModel: (model) =>
    set({
      currentModel: model,
    }),
}));