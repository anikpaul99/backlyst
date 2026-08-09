import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return {
      message: 'Backlink Management Server Running.',
      documentation: `http://localhost:${process.env.PORT}/api/docs`,
    };
  }
}
