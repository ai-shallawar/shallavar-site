import { useSyncExternalStore } from "react";

/** A value shared between a page and the enquiry form, kept while the visitor moves around the site. */
const createShared = () => {
  let value = "";
  const listeners = new Set<() => void>();
  return {
    set(next: string) {
      value = next;
      listeners.forEach((l) => l());
    },
    use: () =>
      useSyncExternalStore(
        (l) => {
          listeners.add(l);
          return () => listeners.delete(l);
        },
        () => value,
        () => "",
      ),
  };
};

/** The name a visitor writes on the paper. */
export const { set: setBusinessName, use: useBusinessName } = createShared();
/** The package a visitor picked, for example "Full Fold website". */
export const { set: setChosenPack, use: useChosenPack } = createShared();
