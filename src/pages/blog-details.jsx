import useSWR from "swr";
import { Link } from "@/src/lib/router";
import { useParams } from "@/src/lib/router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, User, MessageSquare, Calendar } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function BlogDetailsPage() {
  const { id } = useParams();
  const { data: post, error: postError, isLoading: postLoading } = useSWR(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    fetcher
  );
  const { data: comments } = useSWR(
    `https://jsonplaceholder.typicode.com/posts/${id}/comments`,
    fetcher
  );
  const { data: author } = useSWR(
    post ? `https://jsonplaceholder.typicode.com/users/${post.userId}` : null,
    fetcher
  );

  if (postError) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <p className="text-destructive">Failed to load post</p>
      </div>
    );
  }

  if (postLoading || !post) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Spinner className="h-8 w-8 text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/blogs">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Post Details</h1>
          <p className="text-muted-foreground">View post content and comments</p>
        </div>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center gap-4 mb-4">
            <Badge variant="secondary">Post #{post.id}</Badge>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Published recently</span>
            </div>
          </div>
          <CardTitle className="text-2xl text-foreground capitalize">{post.title}</CardTitle>
          {author && (
            <div className="flex items-center gap-3 mt-4">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {author.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-foreground">{author.name}</p>
                <p className="text-sm text-muted-foreground">{author.email}</p>
              </div>
            </div>
          )}
        </CardHeader>
        <CardContent>
          <p className="text-foreground leading-relaxed whitespace-pre-wrap">{post.body}</p>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            Comments ({comments?.length || 0})
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Reader comments and discussions
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {comments?.map((comment) => (
            <div
              key={comment.id}
              className="border-b border-border pb-4 last:border-0 last:pb-0"
            >
              <div className="flex items-start gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
                    {comment.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-foreground truncate capitalize">
                      {comment.name}
                    </span>
                    <span className="text-xs text-muted-foreground truncate">
                      {comment.email}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{comment.body}</p>
                </div>
              </div>
            </div>
          ))}
          {!comments && (
            <div className="flex justify-center py-4">
              <Spinner className="h-6 w-6 text-primary" />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
