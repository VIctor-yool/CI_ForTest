import { Controller, Get } from '@nestjs/common';

@Controller('hello')
export class HelloController {
  @Get()
  hello(): string {
    return 'Hello World';
  }

  @Get('docker')
  helloDocker(): string {
    return 'Hello Docker';
  }

  @Get('cicd')
  helloCicd(): string {
    return 'Hello CI/CD';
  }
}
