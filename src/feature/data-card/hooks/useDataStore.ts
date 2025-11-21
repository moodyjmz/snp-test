// hook for data store service

import { useEffect, useState, useCallback } from "react";
import type {
  CreateDataStoreCard,
  DataStoreCard,
} from "../../../types/data-store";
import { DataStoreService } from "../../../services/DataStore";
// these paths would be better added to a path alias in a larger project

// would be used in components to access the data store service
const dataStoreServiceInstance = new DataStoreService();

export const useDataStore = () => {
  // map to react hook

  // point of service is to abstract and not couple the service to react

  // the hook is the 'adaptor' between react and the service

  const [dataStores, setDataStores] = useState<DataStoreCard[]>([]);

  // now because we are simulating an async call, we need to handle that
  // this should probably be wrapped in useCallback to avoid re-creating the function
  const refreshDataStores = useCallback(async () => {
    const allDataStores = await dataStoreServiceInstance.getAll();
    setDataStores(allDataStores);
    // should really have some error handling here
    // plus loading, however as we doing in memory and
    // this will never happen, ignored
  }, []);

  useEffect(() => {
    // initial load
    refreshDataStores();
  }, [refreshDataStores]);

  const createDataStore = useCallback(
    async (dataStore: CreateDataStoreCard) => {
      await dataStoreServiceInstance.setItem(dataStore);
      await refreshDataStores();
    },
    [refreshDataStores]
  );

  const deleteDataStore = useCallback(
    async (key: string) => {
      await dataStoreServiceInstance.removeItem(key);
      await refreshDataStores();
    },
    [refreshDataStores]
  );

  const updateDataStore = useCallback(
    async (key: string, dataStore: CreateDataStoreCard) => {
      await dataStoreServiceInstance.updateItem(key, dataStore);
      await refreshDataStores();
    },
    [refreshDataStores]
  );

  const clearDataStores = useCallback(async () => {
    await dataStoreServiceInstance.clear();
    await refreshDataStores();
  }, [refreshDataStores]);

  const getDataStore = useCallback(
    async (key: string): Promise<DataStoreCard | undefined> => {
      return await dataStoreServiceInstance.getItem(key);
    },
    [dataStoreServiceInstance]
  );

  return {
    dataStores,
    createDataStore,
    deleteDataStore,
    updateDataStore,
    clearDataStores,
    getDataStore,
  };
};
