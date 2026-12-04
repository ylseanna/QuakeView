import { immer } from "zustand/middleware/immer";
import { createStore } from "zustand/vanilla";

import { Earthquake } from "@/components/data-sources/earthquake-catalog/types";
import { DataSourceFiltering, Extent } from "../components/data-sources/types";

export type DataState = {
  data: {
    [id: string]: {
      data: Earthquake[];
      addedVars: string[];
      bounds: { [variable: string]: [number, number] | null };
      extent: Extent;
      filters: DataSourceFiltering;
    };
  };
  allIDs: string[];
};

export type DataActions = {
  addData: (
    id: string,
    data: Earthquake[],
    addedVars: string[],
    bounds: { [variable: string]: [number, number] | null },
    extent: Extent,
    filters: DataSourceFiltering,
  ) => void;
  removeData: (id: string) => void;
};

export type DataStore = DataState & DataActions & { reset: () => void };

export const defaultInitState: DataState = { data: {}, allIDs: [] };

export const createDataStore = (initState: DataState = defaultInitState) => {
  return createStore<DataStore>()(
    immer((set) => ({
      ...initState,
      reset: () => {
        set((state) => (state = { ...state, ...initState }));
      },
      addData: (id, data, addedVars, dataBounds, extent, filters) =>
        set((state) => {
          state.data[id] = {
            data: data,
            addedVars: addedVars,
            bounds: dataBounds,
            extent: extent,
            filters: filters,
          };
          state.allIDs.push(id);
        }),
      removeData: (id) =>
        set((state) => {
          delete state.data[id];
          state.allIDs.splice(
            state.allIDs.findIndex((iid) => iid === id),
            1,
          );
        }),
    })),
  );
};
