import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ProductsModule } from './products/products.module';
import { RequestsModule } from './requests/requests.module';

const mongodbUri = process.env.MONGODB_URI;

if (!mongodbUri) {
  throw new Error(
    'Missing required environment variable MONGODB_URI. Set it in .env before starting the API.',
  );
}

@Module({
  imports: [
    MongooseModule.forRoot(mongodbUri),
    AuthModule,
    ProductsModule,
    RequestsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
