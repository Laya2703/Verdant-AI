
'use client';

import type { ChangeEvent} from 'react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { diagnosePlantIssue, type DiagnosePlantIssueOutput } from '@/ai/flows/diagnose-plant-issue';
import Image from 'next/image';
import { 
  UploadCloud, 
  Lightbulb, 
  AlertTriangle, 
  ListChecks, 
  Loader2, 
  Leaf, 
  Stethoscope, 
  ClipboardList,
  Gauge,
  ShieldCheck,
  HelpCircle,
  SignalLow,
  SignalMedium,
  SignalHigh,
  Info
} from 'lucide-react';

export default function DiagnosisForm() {
  const [description, setDescription] = useState('');
  const [photoDataUri, setPhotoDataUri] = useState<string | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DiagnosePlantIssueOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoDataUri(reader.result as string);
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPhotoDataUri(null);
      setPhotoPreview(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!photoDataUri) {
      toast({
        title: 'Missing Photo',
        description: 'Please provide a photo of your plant for diagnosis.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      toast({
        title: 'Diagnosing Plant...',
        description: 'Our AI is analyzing your plant. This may take a moment.',
      });
      // Pass description even if it's an empty string; the AI flow handles it as optional.
      const diagnosisResult = await diagnosePlantIssue({ photoDataUri, description });
      setResult(diagnosisResult);
      toast({
        title: 'Diagnosis Complete!',
        description: 'Check the detailed results below.',
        variant: 'default',
        className: 'bg-primary text-primary-foreground'
      });
    } catch (err) {
      console.error('Diagnosis error:', err);
      let errorMessage = 'Failed to diagnose plant. Please try again.';
      if (err instanceof Error) {
        errorMessage = err.message.includes("API key not valid") 
          ? "AI service configuration error. Please check API key."
          : err.message;
      }
      setError(errorMessage);
      toast({
        title: 'Diagnosis Failed',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const renderSeverityIcon = (severity: 'Low' | 'Medium' | 'High' | 'Unknown') => {
    switch (severity) {
      case 'Low': return <SignalLow className="mr-2 h-5 w-5 text-green-500" />;
      case 'Medium': return <SignalMedium className="mr-2 h-5 w-5 text-yellow-500" />;
      case 'High': return <SignalHigh className="mr-2 h-5 w-5 text-red-500" />;
      case 'Unknown':
      default: return <Info className="mr-2 h-5 w-5 text-muted-foreground" />;
    }
  };


  return (
    <Card className="max-w-2xl mx-auto shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center">
          <UploadCloud className="mr-2 h-6 w-6 text-primary" /> Submit Plant for Diagnosis
        </CardTitle>
        <CardDescription>
          Provide a clear photo. You can also add a description of any symptoms or concerns for a more accurate AI diagnosis.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="photo" className="block text-sm font-medium text-foreground mb-1">
              Plant Photo (Required)
            </label>
            <Input
              id="photo"
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="file:text-primary file:font-semibold"
              required
            />
            {photoPreview && (
              <div className="mt-4 relative w-full h-64 border rounded-md overflow-hidden">
                <Image src={photoPreview} alt="Plant preview" layout="fill" objectFit="contain" data-ai-hint="uploaded plant" />
              </div>
            )}
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-foreground mb-1">
              Description of Issue (Optional)
            </label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., Yellowing leaves with brown spots, wilting, pests observed, type of plant if known..."
              rows={4}
            />
          </div>

          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Diagnosing...
              </>
            ) : (
              'Get AI Diagnosis'
            )}
          </Button>
        </form>

        {error && (
          <Alert variant="destructive" className="mt-6">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {result && (
          <div className="mt-8 space-y-6">
            {/* Plant Identification Section */}
            <Card className="border-primary shadow-md">
              <CardHeader>
                <CardTitle className="font-headline text-xl flex items-center">
                  <Leaf className="mr-2 h-5 w-5 text-primary" /> Plant Identification
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {result.plantIdentification.commonName && (
                  <div>
                    <h3 className="font-semibold text-md">Common Name:</h3>
                    <p className="text-foreground/90">{result.plantIdentification.commonName}</p>
                  </div>
                )}
                {result.plantIdentification.latinName && (
                  <div>
                    <h3 className="font-semibold text-md">Latin Name:</h3>
                    <p className="text-foreground/90">{result.plantIdentification.latinName}</p>
                  </div>
                )}
                <div>
                  <h3 className="font-semibold text-md flex items-center"><Gauge className="mr-2 h-5 w-5 text-blue-500" />Identification Confidence:</h3>
                  <p className="text-foreground/90 mb-1">{(result.plantIdentification.identificationConfidence * 100).toFixed(0)}%</p>
                  <Progress value={result.plantIdentification.identificationConfidence * 100} className="h-2.5" />
                </div>
              </CardContent>
            </Card>

            {/* Issue Diagnosis Section */}
            <Card className="border-primary shadow-md">
              <CardHeader>
                <CardTitle className="font-headline text-xl flex items-center">
                  <Stethoscope className="mr-2 h-5 w-5 text-primary" /> Issue Diagnosis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">Primary Issue:</h3>
                  <p className="text-foreground/90 text-md">{result.issueDiagnosis.primaryIssue}</p>
                </div>
                 <div>
                  <h3 className="font-semibold text-lg flex items-center"><ClipboardList className="mr-2 h-5 w-5 text-indigo-500" />Symptoms Observed (by AI):</h3>
                  <p className="text-foreground/90">{result.issueDiagnosis.descriptionOfSymptoms}</p>
                </div>
                {result.issueDiagnosis.possibleCauses && result.issueDiagnosis.possibleCauses.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-lg flex items-center"><Lightbulb className="mr-2 h-5 w-5 text-yellow-400" />Possible Causes:</h3>
                    <ul className="list-disc list-inside space-y-1 text-foreground/90">
                      {result.issueDiagnosis.possibleCauses.map((cause, index) => (
                        <li key={index}>{cause}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div>
                  <h3 className="font-semibold text-lg flex items-center">
                    {renderSeverityIcon(result.issueDiagnosis.severity)}
                    Severity:
                  </h3>
                  <p className="text-foreground/90">{result.issueDiagnosis.severity}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg flex items-center"><Gauge className="mr-2 h-5 w-5 text-blue-500" />Diagnostic Confidence:</h3>
                   <p className="text-foreground/90 mb-1">{(result.issueDiagnosis.diagnosticConfidence * 100).toFixed(0)}%</p>
                  <Progress value={result.issueDiagnosis.diagnosticConfidence * 100} className="h-2.5" />
                </div>
              </CardContent>
            </Card>

            {/* Treatment Recommendations Section */}
            {result.treatmentRecommendations && result.treatmentRecommendations.length > 0 && (
              <Card className="border-primary shadow-md">
                <CardHeader>
                  <CardTitle className="font-headline text-xl flex items-center">
                    <ListChecks className="mr-2 h-5 w-5 text-purple-500" /> Treatment Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-1 text-foreground/90">
                    {result.treatmentRecommendations.map((rec, index) => (
                      <li key={index}>{rec}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
            
            {/* Preventative Measures Section */}
            {result.preventativeMeasures && result.preventativeMeasures.length > 0 && (
               <Card className="border-primary shadow-md">
                <CardHeader>
                  <CardTitle className="font-headline text-xl flex items-center">
                    <ShieldCheck className="mr-2 h-5 w-5 text-green-600" /> Preventative Measures
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-1 text-foreground/90">
                    {result.preventativeMeasures.map((measure, index) => (
                      <li key={index}>{measure}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

