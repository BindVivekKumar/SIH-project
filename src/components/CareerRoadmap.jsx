import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

export function CareerRoadmap() {
  const roadmap = [
    { step: 1, title: "Learn Programming Basics", description: "Start with JavaScript, Python, or C++." },
    { step: 2, title: "Frontend Development", description: "HTML, CSS, React, TailwindCSS." },
    { step: 3, title: "Backend Development", description: "Node.js, Express, MongoDB." },
    { step: 4, title: "Internships & Projects", description: "Apply your skills on real projects." },
    { step: 5, title: "Advanced Skills", description: "Cloud, System Design, Algorithms." },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-blue-600 mb-4">AI Career Roadmap</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {roadmap.map((step) => (
          <Card key={step.step}>
            <CardHeader>
              <CardTitle>Step {step.step}: {step.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">{step.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
