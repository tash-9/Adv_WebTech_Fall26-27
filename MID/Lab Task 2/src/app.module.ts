import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PostgresDatabaseProviderModule } from "@/providers/database/postgres/provider.module";
import { AppController } from "@/src/app.controller";
import { AppService } from "@/src/app.service";
import global_config from "@/config/global_config";
import { EquipmentModule } from "@/modules/equipment/equipment.module";
import { LabModule } from "@/modules/lab/lab.module";
import { ProtocolModule } from "@/modules/protocol/protocol.module";

@Module({
  imports: [
    PostgresDatabaseProviderModule,

    ConfigModule.forRoot({
      isGlobal: true,
      load: [],
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      load: [global_config],
    }),
    LabModule,
    EquipmentModule,
    ProtocolModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
