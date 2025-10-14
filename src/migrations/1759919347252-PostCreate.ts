import { MigrationInterface, QueryRunner } from 'typeorm';

export class PostCreate1759919347252 implements MigrationInterface {
  name = 'PostCreate1759919347252';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "coffee" ADD "catego" integer NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "coffee" DROP COLUMN "catego"`);
  }
}
