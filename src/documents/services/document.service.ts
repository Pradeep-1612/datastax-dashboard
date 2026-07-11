import { createHttpClient } from "../../core/services/create-http-client.service";

const documentServiceClient = createHttpClient(
    "/v1/selfservice/selfservice_collection1", {
    'X-Cassandra-token': 'cassandra:cassandra',
});

export const documentService = {
    getDocumentById(query: any) {
        const body = {
            find: {
                filter: {
                    ...query
                }
            }
        };

        return documentServiceClient.post("", body);
    },
    addDocument(body: any): any {
        // Create the request body with the required structure
        const baseBody = {
            insertOne: {
                document: {
                    ...body
                },
            },
        };
        return documentServiceClient.post("", baseBody);
    },
    updateDocument(id: string, body: any): any {
        // Create the request body with the required structure
        const baseBody = {
            updateOne: {
                filter: {
                    _id: id,
                },
                update: {
                    $set: {
                        ...body,
                    },
                },
            },
        };
        return documentServiceClient.post("", baseBody);
    },
    deleteDocument(id: string): any {
        // Create the request body with the required structure
        const baseBody = {
            deleteOne: {
                filter: {
                    _id: id,
                },
            },
        };
        return documentServiceClient.post("", baseBody);
    }
}