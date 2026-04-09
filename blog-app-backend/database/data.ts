import { Db, MongoClient } from "mongodb";

export class DB {
    private static readonly url = "mongodb://localhost:27017";
    private static readonly dbName = "Blog";
    public static readonly client = new MongoClient(this.url);
    private static db: Db | undefined = undefined;

    public static async createDBConnection() : Promise<Db> {
        if (!this.db) {
            await this.client.connect();
            this.db = this.client.db(this.dbName);
        }

        return this.db;
    }

    public static getDb(): Db {
        if (!this.db) {
            throw new Error("Database not initialized. Call DB.createDBConnection() at startup.");
        }

        return this.db;
    }
}