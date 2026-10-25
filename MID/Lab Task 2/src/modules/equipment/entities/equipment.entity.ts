import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "equipments" })
export class Equipment {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "name" })
  name!: string;

  @Column({ name: "availability" })
  availability!: string;

  @Column({ name: "lab_name" })
  labName!: string;

  @Column({ name: "allowed_users" })
  allowedUsers!: string;

  @Column({
    name: "created_at",
    type: "timestamp",
    default: () => "CURRENT_TIMESTAMP",
  })
  createdAt!: Date;
}
