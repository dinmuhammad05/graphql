import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { UserService } from './models/users.service';
import { UserResolver } from './models/resolvers/users.resolver';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      graphiql:true,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      playground: true, // eski Playground’ni yoqadi
      introspection: true, // DOCS/SCHEMA uchun kerak
    }),
  ],
  providers: [UserResolver, UserService],
})
export class AppModule {}
