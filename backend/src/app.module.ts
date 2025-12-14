import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MyListModule } from './my-list/my-list.module';

@Module({
  imports: [MyListModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
