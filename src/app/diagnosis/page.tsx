import DiagnosisForm from './components/DiagnosisForm';

export default function DiagnosisPage() {
  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="font-headline text-3xl sm:text-4xl font-bold text-primary">AI Plant Diagnosis</h1>
        <p className="mt-2 text-lg text-foreground/80 max-w-xl mx-auto">
          Upload a photo of your plant and describe the issue. Our AI will help identify potential problems and suggest solutions.
        </p>
      </header>
      
      <DiagnosisForm />
    </div>
  );
}
