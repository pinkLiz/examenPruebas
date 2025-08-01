import { rest } from "msw";

export const handles = [
  rest.get("https://jsonplaceholder.typicode.com/posts", (req, res, ctx) => {
    const listTodoMockData = [
      {
        userId: 1,
        id: 1,
        title: "Bring coffee",
        body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
      },
      {
        userId: 1,
        id: 2,
        title: "Focus on javascript",
        body: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla",
      },
      {
        userId: 1,
        id: 3,
        title: "Learn to cook",
        body: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut",
      },
    ];

    return res(ctx.status(200), ctx.json(listTodoMockData));
  }),

  rest.post('https://jsonplaceholder.typicode.com/post', (req, res, ctx) => {
    const addTodoMockData = {
      title: "ideas",
      body: "testing",
      userId: 1,
      id: 101,
    };

    return res(ctx.status(201),ctx.json(addTodoMockData));
    
  }),
];
