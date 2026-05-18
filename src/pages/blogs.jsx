import { useState } from "react";
import useSWR from "swr";
import { Link } from "@/src/lib/router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, ChevronRight, User } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function BlogsPage() {
  const { data: posts, error: postsError, isLoading: postsLoading } = useSWR(
    "https://jsonplaceholder.typicode.com/posts",
    fetcher
  );
  const { data: users } = useSWR(
    "https://jsonplaceholder.typicode.com/users",
    fetcher
  );
  const [search, setSearch] = useState("");

  const getUserName = (userId) => {
    return users?.find((u) => u.id === userId)?.name || "Unknown Author";
  };

  const filteredPosts = posts?.filter(
    (post) =>
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.body.toLowerCase().includes(search.toLowerCase())
  );

  if (postsError) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <p className="text-destructive">Failed to load posts</p>
      </div>
    );
  }

  if (postsLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Spinner className="h-8 w-8 text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Blog Posts</h1>
        <p className="text-muted-foreground">Browse and manage all blog posts</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search posts by title or content..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-secondary border-border"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredPosts?.map((post) => (
          <Link key={post.id} href={`/blogs/${post.id}`}>
            <Card className="bg-card border-border transition-all hover:border-primary/50 hover:shadow-lg cursor-pointer h-full flex flex-col">
              <CardHeader className="pb-2">
                <Badge variant="secondary" className="w-fit mb-2">
                  Post #{post.id}
                </Badge>
                <CardTitle className="text-lg text-foreground line-clamp-2 capitalize">
                  {post.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="text-muted-foreground line-clamp-3">
                  {post.body}
                </CardDescription>
              </CardContent>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="h-4 w-4" />
                    <span>{getUserName(post.userId)}</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {filteredPosts?.length === 0 && (
        <div className="flex h-32 items-center justify-center">
          <p className="text-muted-foreground">No posts found matching your search</p>
        </div>
      )}
    </div>
  );
}
