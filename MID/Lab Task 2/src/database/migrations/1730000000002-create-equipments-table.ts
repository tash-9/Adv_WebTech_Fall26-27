import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateEquipmentsTable1730000000002 implements MigrationInterface {
  name = "CreateEquipmentsTable1730000000002";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: "equipments",
        columns: [
          {
            name: "id",
            type: "uuid",
            isPrimary: true,
            generationStrategy: "uuid",
            default: "gen_random_uuid()",
          },
          {
            name: "name",
            type: "varchar",
            isNullable: false,
          },
          {
            name: "availability",
            type: "varchar",
            isNullable: false,
          },
          {
            name: "lab_name",
            type: "varchar",
            isNullable: false,
          },
          {
            name: "allowed_users",
            type: "varchar",
            isNullable: false,
          },
          {
            name: "created_at",
            type: "timestamp",
            default: "CURRENT_TIMESTAMP",
          },
        ],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable("equipments");
  }
}
