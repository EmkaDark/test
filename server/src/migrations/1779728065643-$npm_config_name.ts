import { MigrationInterface, QueryRunner } from "typeorm";

export class  $npmConfigName1779728065643 implements MigrationInterface {
    name = ' $npmConfigName1779728065643'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "record" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "volume" integer NOT NULL, "date" TIMESTAMP NOT NULL, "initials" character varying NOT NULL, "created_At" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_5cb1f4d1aff275cf9001f4343b9" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "record"`);
    }

}
