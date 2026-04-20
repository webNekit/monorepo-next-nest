import { articleQueryParamsCache } from "./apps/web/src/features/articles/model/query-params";
const resolved = { search: "test", isActive: "false", categoryId: "123" };
console.log(articleQueryParamsCache.parse(resolved));
