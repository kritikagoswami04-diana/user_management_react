import useSWR from "swr";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, ShoppingBag, FileText, CheckSquare, TrendingUp, TrendingDown, Clock } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { Link } from "@/src/lib/router";

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function DashboardPage() {
  const { data: users } = useSWR("https://jsonplaceholder.typicode.com/users", fetcher);
  const { data: products } = useSWR("https://fakestoreapi.com/products", fetcher);
  const { data: posts } = useSWR("https://jsonplaceholder.typicode.com/posts", fetcher);

  const stats = [
    {
      title: "Total Users",
      value: users?.length || 0,
      icon: Users,
      trend: "+12%",
      trendUp: true,
      href: "/users",
    },
    {
      title: "Total Products",
      value: products?.length || 0,
      icon: ShoppingBag,
      trend: "+8%",
      trendUp: true,
      href: "/products",
    },
    {
      title: "Total Posts",
      value: posts?.length || 0,
      icon: FileText,
      trend: "+24%",
      trendUp: true,
      href: "/blogs",
    },
    {
      title: "Tasks",
      value: "View",
      icon: CheckSquare,
      trend: "Active",
      trendUp: null,
      href: "/tasks",
    },
  ];

  const recentActivity = [
    { action: "New user registered", time: "2 minutes ago", type: "user" },
    { action: "Product added to inventory", time: "15 minutes ago", type: "product" },
    { action: "New blog post published", time: "1 hour ago", type: "post" },
    { action: "Order completed", time: "2 hours ago", type: "order" },
    { action: "Task marked as complete", time: "3 hours ago", type: "task" },
  ];

  const isLoading = !users || !products || !posts;

  if (isLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Spinner className="h-8 w-8 text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here&apos;s an overview of your admin panel.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.title} href={stat.href}>
            <Card className="bg-card border-border transition-colors hover:border-primary/50">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="flex items-center gap-1 text-xs">
                  {stat.trendUp !== null ? (
                    <>
                      {stat.trendUp ? (
                        <TrendingUp className="h-3 w-3 text-primary" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-destructive" />
                      )}
                      <span className={stat.trendUp ? "text-primary" : "text-destructive"}>
                        {stat.trend}
                      </span>
                      <span className="text-muted-foreground">from last month</span>
                    </>
                  ) : (
                    <span className="text-muted-foreground">{stat.trend}</span>
                  )}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Recent Activity</CardTitle>
            <CardDescription className="text-muted-foreground">
              Latest actions across your admin panel
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                    <Clock className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Quick Stats</CardTitle>
            <CardDescription className="text-muted-foreground">
              Overview of key metrics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Active Users</span>
                <span className="text-sm font-medium text-foreground">{users?.length || 0}</span>
              </div>
              <div className="h-2 rounded-full bg-secondary">
                <div className="h-2 w-[75%] rounded-full bg-primary" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Products in Stock</span>
                <span className="text-sm font-medium text-foreground">{products?.length || 0}</span>
              </div>
              <div className="h-2 rounded-full bg-secondary">
                <div className="h-2 w-[60%] rounded-full bg-chart-2" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Published Posts</span>
                <span className="text-sm font-medium text-foreground">{posts?.length || 0}</span>
              </div>
              <div className="h-2 rounded-full bg-secondary">
                <div className="h-2 w-[90%] rounded-full bg-chart-3" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
