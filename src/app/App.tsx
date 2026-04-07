import { useState } from 'react';
import { Microscope, Leaf, PawPrint, Loader2, History } from 'lucide-react';
import { ImageUpload } from './components/ImageUpload';
import { AnalysisResults } from './components/AnalysisResults';
import { Disease } from './components/DiseaseCard';
import { simulateAnalysis } from './data/mockDiseases';
import { Button } from './components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';

type AnalysisType = 'crop' | 'animal';

interface AnalysisHistory {
  id: string;
  type: AnalysisType;
  timestamp: Date;
  preview: string;
  diseases: Disease[];
  isHealthy: boolean;
}

export default function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysisType, setAnalysisType] = useState<AnalysisType>('crop');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{
    diseases: Disease[];
    isHealthy: boolean;
  } | null>(null);
  const [history, setHistory] = useState<AnalysisHistory[]>([]);

  const handleImageSelect = (file: File, preview: string) => {
    setSelectedImage(preview);
    setAnalysisResult(null);
  };

  const handleClearImage = () => {
    setSelectedImage(null);
    setAnalysisResult(null);
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const result = await simulateAnalysis(analysisType);
      setAnalysisResult(result);

      // Add to history
      const newHistoryItem: AnalysisHistory = {
        id: Date.now().toString(),
        type: analysisType,
        timestamp: new Date(),
        preview: selectedImage,
        diseases: result.diseases,
        isHealthy: result.isHealthy,
      };
      setHistory((prev) => [newHistoryItem, ...prev.slice(0, 4)]); // Keep last 5 items
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-emerald-50">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-600 rounded-lg">
              <Microscope className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">AgriHealth AI</h1>
              <p className="text-gray-600">Advanced Disease Detection for Crops & Animals</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Upload and Analysis */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Upload Image for Analysis</CardTitle>
                <CardDescription>
                  Select whether you're analyzing a crop or animal, then upload an image to detect potential diseases
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Type Selector */}
                <Tabs
                  value={analysisType}
                  onValueChange={(value) => setAnalysisType(value as AnalysisType)}
                >
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="crop" className="flex items-center gap-2">
                      <Leaf className="h-4 w-4" />
                      Crop Disease
                    </TabsTrigger>
                    <TabsTrigger value="animal" className="flex items-center gap-2">
                      <PawPrint className="h-4 w-4" />
                      Animal Disease
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="crop" className="mt-6 space-y-4">
                    <ImageUpload
                      onImageSelect={handleImageSelect}
                      selectedImage={selectedImage}
                      onClear={handleClearImage}
                    />
                    <p className="text-sm text-gray-500">
                      Upload a clear photo of the plant showing any affected areas such as leaves, stems, or fruits.
                    </p>
                  </TabsContent>

                  <TabsContent value="animal" className="mt-6 space-y-4">
                    <ImageUpload
                      onImageSelect={handleImageSelect}
                      selectedImage={selectedImage}
                      onClear={handleClearImage}
                    />
                    <p className="text-sm text-gray-500">
                      Upload a clear photo of the affected animal showing any symptoms or problem areas.
                    </p>
                  </TabsContent>
                </Tabs>

                {/* Analyze Button */}
                <Button
                  onClick={handleAnalyze}
                  disabled={!selectedImage || isAnalyzing}
                  className="w-full"
                  size="lg"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      Analyzing Image...
                    </>
                  ) : (
                    <>
                      <Microscope className="h-5 w-5 mr-2" />
                      Analyze for Diseases
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Analysis Results */}
            {analysisResult && (
              <Card>
                <CardHeader>
                  <CardTitle>Analysis Results</CardTitle>
                  <CardDescription>
                    AI-powered disease detection completed
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <AnalysisResults
                    diseases={analysisResult.diseases}
                    isHealthy={analysisResult.isHealthy}
                    analysisType={analysisType}
                  />
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Info and History */}
          <div className="space-y-6">
            {/* How it Works */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Microscope className="h-5 w-5" />
                  How It Works
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-gray-600">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-600 text-white flex items-center justify-center text-xs font-bold">
                    1
                  </div>
                  <p>Select whether you're analyzing a crop or animal</p>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-600 text-white flex items-center justify-center text-xs font-bold">
                    2
                  </div>
                  <p>Upload a clear photo showing any symptoms or affected areas</p>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-600 text-white flex items-center justify-center text-xs font-bold">
                    3
                  </div>
                  <p>Our AI analyzes the image for potential diseases</p>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-600 text-white flex items-center justify-center text-xs font-bold">
                    4
                  </div>
                  <p>Review results with treatment recommendations</p>
                </div>
              </CardContent>
            </Card>

            {/* Analysis History */}
            {history.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <History className="h-5 w-5" />
                    Recent Analyses
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {history.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3 p-3 rounded-lg border hover:bg-gray-50 transition-colors"
                    >
                      <img
                        src={item.preview}
                        alt="Analysis preview"
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {item.type === 'crop' ? (
                            <Leaf className="h-4 w-4 text-green-600" />
                          ) : (
                            <PawPrint className="h-4 w-4 text-blue-600" />
                          )}
                          <span className="text-sm font-medium capitalize">{item.type}</span>
                        </div>
                        <p className="text-xs text-gray-500 truncate">
                          {item.isHealthy
                            ? 'Healthy - No diseases detected'
                            : `${item.diseases.length} disease${item.diseases.length > 1 ? 's' : ''} detected`}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          {item.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Disclaimer */}
            <Card className="bg-amber-50 border-amber-200">
              <CardHeader>
                <CardTitle className="text-sm">Important Notice</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-gray-600 space-y-2">
                <p>
                  This AI tool provides preliminary disease detection results for informational purposes only.
                </p>
                <p>
                  Always consult with qualified agricultural experts, veterinarians, or plant pathologists for accurate diagnosis and treatment plans.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
