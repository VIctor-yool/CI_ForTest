import { Injectable } from '@nestjs/common';

@Injectable()
export class HelloService {
  findAll() {
    return `This action returns all hello`;
  }

  findOne(id: number) {
    return `This action returns a #${id} hello`;
  }
}
