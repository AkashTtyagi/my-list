import request from 'supertest';
import { Test } from '@nestjs/testing';
import { AppModule } from '../app.module';
//Specification file
describe('My List (e2e)', () => {
  let app;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  it('Add to my list', () => {
    return request(app.getHttpServer())
      .post('/my-list')
      .send({ contentId: 'movie1', contentType: 'MOVIE' })
      .expect(201);
  });
});
