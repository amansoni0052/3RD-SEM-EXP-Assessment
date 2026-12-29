const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const students = [{ id: 1, name: 'Aman Soni', course: 'CSE-DS' }];

const schema = buildSchema(`
  type Student { id: Int, name: String, course: String }
  type Query { hello: String, student(id: Int!): Student }
`);

const root = {
  hello: () => 'Hello from GraphQL',
  student: ({ id }) => students.find((s) => s.id === id),
};

const app = express();
app.use('/graphql', graphqlHTTP({ schema, rootValue: root, graphiql: true }));
app.listen(4000, () => console.log('GraphQL running at http://localhost:4000/graphql'));
