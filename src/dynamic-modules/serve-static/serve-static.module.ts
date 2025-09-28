import { ServeStaticModule } from "@nestjs/serve-static";
import * as path from "path";

export const ServeStaticDynamicModule = ServeStaticModule.forRoot({
  rootPath: path.join(process.cwd(), "media"),
  serveRoot: "/media",
});
