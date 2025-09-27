import { INestApplication, RequestMethod } from "@nestjs/common";

export function GlobalPrefixAdapter(app: INestApplication) {
  app.setGlobalPrefix("/v1", {
    exclude: [{ path: "/docs", method: RequestMethod.GET }],
  });
}
