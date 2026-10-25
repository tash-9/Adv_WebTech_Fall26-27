import { IsNotEmpty } from "class-validator";

export class CreateEquipmentDto {
  @IsNotEmpty()
  name!: string;

  @IsNotEmpty()
  availability!: string;

  @IsNotEmpty()
  labName!: string;

  @IsNotEmpty()
  allowedUsers!: string;
}
