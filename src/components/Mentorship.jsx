import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { ExternalLink } from "lucide-react";

const mentors = [
  { name: "Rohit Sharma", expertise: "Frontend Development", availability: "Mon, Wed" },
  { name: "Anjali Singh", expertise: "Backend Development", availability: "Tue, Thu" },
  { name: "Vikram Patel", expertise: "Career Guidance", availability: "Fri" },
];

export function Mentorship() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-blue-600 mb-4">Peer Mentorship</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mentors.map((mentor, idx) => (
          <Card key={idx}>
            <CardHeader>
              <CardTitle>{mentor.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-gray-600">Expertise: {mentor.expertise}</p>
              <p className="text-gray-600">Availability: {mentor.availability}</p>
              <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border rounded text-blue-600 hover:bg-blue-50 transition">
                <ExternalLink className="w-4 h-4" /> Connect
              </button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
