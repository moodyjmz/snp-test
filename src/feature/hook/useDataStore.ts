// hook for data store service

import { useEffect, useState } from 'react';
import type { DataStoreCard } from '../../types/data-store';
import { DataStoreService } from '../../service/DataStore';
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
    const refreshDataStores = async () => {
        const allDataStores = await dataStoreServiceInstance.getAll();
        setDataStores(allDataStores);
        // should really have some error handling here
        // plus loading, however as we doing in memory and
        // this will never happen, ignored
    };

    useEffect(() => {
        // initial load
        refreshDataStores();
    }, [refreshDataStores]);

    const createDataStore = async (key: string, dataStore: DataStoreCard) => {
        await dataStoreServiceInstance.setItem(key, dataStore);
        await refreshDataStores();
    }

    const deleteDataStore = async (key: string) => {
        await dataStoreServiceInstance.removeItem(key);
        await refreshDataStores();
    }

    const clearDataStores = async () => {
        await dataStoreServiceInstance.clear();
        await refreshDataStores();
    }

    const getDataStore = async (key: string): Promise<DataStoreCard | undefined> => {
        return await dataStoreServiceInstance.getItem(key);
    }

    return {
        dataStores,
        createDataStore,
        deleteDataStore,
        clearDataStores,
        getDataStore,
    }
}
