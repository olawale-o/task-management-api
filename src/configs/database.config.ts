export interface IMongoDBConfig {
  databaseUrl: string;
}

export const MongoDbConfig: IMongoDBConfig = {
  databaseUrl: 'mongodb://127.0.0.1:27017/taskdb',
};
