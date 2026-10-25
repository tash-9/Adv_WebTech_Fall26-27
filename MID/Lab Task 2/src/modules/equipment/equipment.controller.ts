import { Body, Controller, Get, Post } from "@nestjs/common";
import { ValidationPipe } from "@/common/pipes/validation.pipe";
import { CreateEquipmentDto } from "@/modules/equipment/dto/create-equipment.dto";
import { EquipmentService } from "@/modules/equipment/equipment.service";

@Controller("equipments")
export class EquipmentController {
  constructor(private readonly equipmentService: EquipmentService) {}

  @Get()
  findAll() {
    return this.equipmentService.findAll();
  }

  @Post()
  create(@Body(new ValidationPipe()) dto: CreateEquipmentDto) {
    return this.equipmentService.create(dto);
  }
}
