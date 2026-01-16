import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';  // correct import
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor(config:ConfigService) {
    const adapter = new PrismaPg({
      connectionString: config.get("DATABASE_URL"), // your database URL
    });
    super({ adapter }); // pass adapter instance here
  }

  cleanDb(){
    return this.$transaction([
      this.bookmark.deleteMany(),
      this.user.deleteMany()
    ])
    
  }
}
