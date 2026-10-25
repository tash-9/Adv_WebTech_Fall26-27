import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateEquipmentDto } from "@/modules/equipment/dto/create-equipment.dto";
import { Equipment } from "@/modules/equipment/entities/equipment.entity";

@Injectable()
export class EquipmentService {
  constructor(
    @InjectRepository(Equipment)
    private readonly equipmentRepository: Repository<Equipment>,
  ) {}

  async findAll(): Promise<Equipment[]> {
    return this.equipmentRepository.find();
  }

  async create(dto: CreateEquipmentDto): Promise<Equipment> {
    const equipment = this.equipmentRepository.create(dto);
    return this.equipmentRepository.save(equipment);
  }
}
