const nestJsCode = `
@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get()
  findAll() {
    return this.postsService.findAll();
  }

  @Post()
  create(@Body() createPostDto: CreatePostDto) {
    return this.postsService.create(createPostDto);
  }
}
`;

const reactCode = `
import { useState, useEffect } from 'react';

function PostList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchPosts() {
      const response = await fetch('/api/posts');
      const data = await response.json();
      setPosts(data);
    }
    fetchPosts();
  }, []);

  return (
    <ul>
      {posts.map(post => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
`;

export function CodeExample() {
  return (
    <section id="code-example" className="container py-24 sm:py-32">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
        Full-Stack Code Example
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="rounded-xl overflow-hidden">
            <h3 className="text-xl font-semibold mb-4 text-center text-accent">
                Backend (NestJS)
            </h3>
            <div className="bg-card p-4 rounded-lg shadow-inner">
                <pre className="font-code text-sm text-foreground overflow-x-auto">
                    <code>{nestJsCode.trim()}</code>
                </pre>
            </div>
        </div>
        <div className="rounded-xl overflow-hidden">
            <h3 className="text-xl font-semibold mb-4 text-center text-accent">
                Frontend (React)
            </h3>
            <div className="bg-card p-4 rounded-lg shadow-inner">
                <pre className="font-code text-sm text-foreground overflow-x-auto">
                    <code>{reactCode.trim()}</code>
                </pre>
            </div>
        </div>
      </div>
    </section>
  );
}
