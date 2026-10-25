import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Equipment } from "@/modules/equipment/entities/equipment.entity";
import { EquipmentController } from "@/modules/equipment/equipment.controller";
import { EquipmentService } from "@/modules/equipment/equipment.service";

@Module({
  imports: [TypeOrmModule.forFeature([Equipment])],
  controllers: [EquipmentController],
  providers: [EquipmentService],
})
export class EquipmentModule {}
