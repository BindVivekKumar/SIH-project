import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";

export function Signup() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-50">
      <Card className="w-96">
        <CardHeader>
          <CardTitle>Signup</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <input className="w-full p-2 border rounded" type="text" placeholder="Full Name" />
          <input className="w-full p-2 border rounded" type="email" placeholder="Email" />
          <input className="w-full p-2 border rounded" type="password" placeholder="Password" />
          <input className="w-full p-2 border rounded" type="password" placeholder="Confirm Password" />
          <Button className="w-full">Signup</Button>
        </CardContent>
      </Card>
    </div>
  );
}
