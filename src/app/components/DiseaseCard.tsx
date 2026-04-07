import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

export interface Disease {
  name: string;
  confidence: number;
  severity: 'low' | 'medium' | 'high';
  symptoms: string[];
  treatment: string;
  prevention: string;
}

interface DiseaseCardProps {
  disease: Disease;
}

export function DiseaseCard({ disease }: DiseaseCardProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'destructive';
      case 'medium':
        return 'default';
      case 'low':
        return 'secondary';
      default:
        return 'secondary';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      case 'medium':
        return <Info className="h-5 w-5 text-yellow-500" />;
      case 'low':
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      default:
        return <Info className="h-5 w-5" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            {getSeverityIcon(disease.severity)}
            <CardTitle>{disease.name}</CardTitle>
          </div>
          <Badge variant={getSeverityColor(disease.severity)}>
            {disease.severity.toUpperCase()}
          </Badge>
        </div>
        <CardDescription>Confidence: {disease.confidence}%</CardDescription>
        <Progress value={disease.confidence} className="mt-2" />
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-medium mb-2">Symptoms:</h4>
          <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
            {disease.symptoms.map((symptom, index) => (
              <li key={index}>{symptom}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-medium mb-2">Treatment:</h4>
          <p className="text-sm text-gray-600">{disease.treatment}</p>
        </div>
        <div>
          <h4 className="font-medium mb-2">Prevention:</h4>
          <p className="text-sm text-gray-600">{disease.prevention}</p>
        </div>
      </CardContent>
    </Card>
  );
}
