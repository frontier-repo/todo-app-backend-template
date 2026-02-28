import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { resolvers } from "./resolvers/index";

// ES Modulesで__dirnameを取得
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// GraphQLスキーマを読み込む
const loadSchema = () => {
	const schemaDir = join(__dirname, "schema");
	const types = readFileSync(join(schemaDir, "types.graphql"), "utf-8");
	const queries = readFileSync(join(schemaDir, "query.graphql"), "utf-8");
	const mutations = readFileSync(join(schemaDir, "mutation.graphql"), "utf-8");
	return types + queries + mutations;
};

// Apollo Serverのインスタンスを作成
const server = new ApolloServer({
	typeDefs: loadSchema(),
	resolvers,
});

// サーバーを起動
const { url } = await startStandaloneServer(server, {
	listen: { port: 46000 },
});

console.log(`🚀 Server ready at ${url}`);
