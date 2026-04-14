import { Client, Account, Storage, Databases, ID } from 'appwrite';

// 1. Initialize the Client
const client = new Client()
    .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT) // Standard Cloud Endpoint
    .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);               // Replace with your Project ID

// 2. Export the Services you need

export const storage = new Storage(client);   // For File Uploads


// Export ID for generating unique identifiers
export { ID };

// Export the client itself in case you need it for advanced setups
export default client;