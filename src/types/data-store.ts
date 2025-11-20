// fields description, type, URL and secret key
// "google-storage", “aws-s3” and “adls”
export type DataStoreTypes = "google-storage" | "aws-s3" | "adls";

export interface DataStoreCard {
  description: string; // A brief description of the data store
  type: DataStoreTypes; // Type of data store
  url: string; // Connection URL or endpoint
  secretKey: string; // Secret key for authentication
}
