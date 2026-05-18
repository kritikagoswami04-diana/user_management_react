import useSWR from "swr";
import { Link } from "@/src/lib/router";
import { useParams } from "@/src/lib/router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Mail, Phone, Globe, Building2, MapPin } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function UserDetailsPage() {
  const { id } = useParams();
  const { data: user, error, isLoading } = useSWR(
    `https://jsonplaceholder.typicode.com/users/${id}`,
    fetcher
  );

  if (error) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <p className="text-destructive">Failed to load user</p>
      </div>
    );
  }

  if (isLoading || !user) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Spinner className="h-8 w-8 text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/users">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-foreground">User Details</h1>
          <p className="text-muted-foreground">View detailed information about this user</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="bg-card border-border lg:col-span-1">
          <CardHeader className="text-center">
            <Avatar className="mx-auto h-24 w-24">
              <AvatarFallback className="bg-primary text-primary-foreground text-3xl">
                {user.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <CardTitle className="text-xl text-foreground mt-4">{user.name}</CardTitle>
            <CardDescription className="text-muted-foreground">@{user.username}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-primary" />
              <span className="text-sm text-foreground">{user.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-primary" />
              <span className="text-sm text-foreground">{user.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <Globe className="h-5 w-5 text-primary" />
              <span className="text-sm text-foreground">{user.website}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Address
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-foreground">{user.address.street}, {user.address.suite}</p>
            <p className="text-foreground">{user.address.city}, {user.address.zipcode}</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              Company
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Badge className="mb-2">{user.company.name}</Badge>
              <p className="text-foreground italic">&quot;{user.company.catchPhrase}&quot;</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Business</p>
              <p className="text-foreground capitalize">{user.company.bs}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
