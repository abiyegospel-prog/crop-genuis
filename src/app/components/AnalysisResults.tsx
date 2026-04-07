import { AlertTriangle, CheckCircle } from 'lucide-react';
import { DiseaseCard, Disease } from './DiseaseCard';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

interface AnalysisResultsProps {
  diseases: Disease[];
  isHealthy: boolean;
  analysisType: 'crop' | 'animal';
}

export function AnalysisResults({ diseases, isHealthy, analysisType }: AnalysisResultsProps) {
  if (isHealthy) {
    return (
      <Alert className="bg-green-50 border-green-200">
        <CheckCircle className="h-5 w-5 text-green-600" />
        <AlertTitle className="text-green-800">Healthy {analysisType === 'crop' ? 'Crop' : 'Animal'}</AlertTitle>
        <AlertDescription className="text-green-700">
          No diseases detected. The {analysisType} appears to be in good health. Continue with regular monitoring and preventive care.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-6">
      <Alert variant="destructive">
        <AlertTriangle className="h-5 w-5" />
        <AlertTitle>Potential Diseases Detected</AlertTitle>
        <AlertDescription>
          Our AI has identified {diseases.length} potential {diseases.length === 1 ? 'disease' : 'diseases'}. Please review the findings below and consult with a professional for proper diagnosis and treatment.
        </AlertDescription>
      </Alert>

      <div className="grid gap-4">
        {diseases.map((disease, index) => (
          <DiseaseCard key={index} disease={disease} />
        ))}
      </div>
    </div>
  );
}
