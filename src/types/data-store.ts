// fields description, type, URL and secret key
// "google-storage", “aws-s3” and “adls”
// make a single source of truth for the data store types
export const DATA_STORE_TYPES = ['google-storage', 'aws-s3', 'adls'] as const;
export type DataStoreType = (typeof DATA_STORE_TYPES)[number];

export interface DataStoreCard {
  id: string; // Unique identifier for the data store
  description: string; // A brief description of the data store
  type: DataStoreType; // Type of data store
  url: string; // Connection URL or endpoint
  secretKey: string; // Secret key for authentication
}

export type CreateDataStoreCard = Omit<DataStoreCard, 'id'>;
