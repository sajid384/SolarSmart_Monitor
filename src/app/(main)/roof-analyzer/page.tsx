'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { fetchRoofAnalysis } from '@/app/actions';
import { Loader2, ScanEye, Upload, PanelTop, Zap, AreaChart } from 'lucide-react';
import type { RoofAnalysis } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const ResultCard = ({ label, value, unit, icon: Icon }: { label: string, value: string | number, unit: string, icon: React.ElementType }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{label}</CardTitle>
            <Icon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
            <p className="text-xs text-muted-foreground">{unit}</p>
        </CardContent>
    </Card>
);

export default function RoofAnalyzerPage() {
  const [files, setFiles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<Partial<RoofAnalysis> | null>(null);
  const { toast } = useToast();

  const onDrop = useCallback((acceptedFiles: any[]) => {
    setAnalysisResult(null);
    setFiles(acceptedFiles.map(file => Object.assign(file, {
      preview: URL.createObjectURL(file)
    })));
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    maxFiles: 1,
  });

  const handleAnalysis = async () => {
    if (files.length === 0) {
      toast({
        variant: "destructive",
        title: "No image selected",
        description: "Please upload an image of a rooftop to analyze.",
      });
      return;
    }
    
    setIsLoading(true);
    setAnalysisResult(null);

    const file = files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
        const base64 = reader.result as string;
        try {
            const result = await fetchRoofAnalysis({ photoDataUri: base64 });
            setAnalysisResult({
                ...result,
                imageUrl: file.preview
            });
        } catch (error) {
            console.error("Analysis failed:", error);
            toast({
                variant: "destructive",
                title: "Analysis Failed",
                description: "Could not analyze the rooftop image. Please try again.",
            });
        } finally {
            setIsLoading(false);
        }
    };
  };

  const preview = files[0]?.preview;

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
          <ScanEye className="h-8 w-8" />
          Roof Image Analyzer
        </h1>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Upload Rooftop Image</CardTitle>
          <CardDescription>Upload a satellite or drone image of a campus rooftop to estimate its solar potential.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div {...getRootProps()} className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer ${isDragActive ? 'border-primary bg-primary/10' : 'border-border'}`}>
                <input {...getInputProps()} />
                <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                {isDragActive ? (
                    <p>Drop the image here...</p>
                ) : (
                    <p>Drag & drop an image here, or click to select a file</p>
                )}
            </div>

             {preview && (
                <div className="mt-4 text-center">
                    <h3 className="font-semibold">Image Preview:</h3>
                    <div className="flex justify-center mt-2">
                        <Image src={preview} alt="Rooftop preview" width={200} height={200} className="rounded-md object-cover" />
                    </div>
                </div>
            )}

            <Button onClick={handleAnalysis} disabled={isLoading || files.length === 0} className="w-full">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ScanEye className="mr-2 h-4 w-4" />}
                Analyze Rooftop
            </Button>
        </CardContent>
      </Card>
      
      {(isLoading || analysisResult) && (
        <Card>
            <CardHeader>
                <CardTitle>Analysis Results</CardTitle>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className="flex items-center justify-center p-8">
                         <Loader2 className="mr-4 h-8 w-8 animate-spin text-primary" />
                         <p className="text-muted-foreground">AI is analyzing the image...</p>
                    </div>
                ) : analysisResult && (
                    <div className="grid gap-4 md:grid-cols-3">
                        <ResultCard label="Estimated Usable Area" value={analysisResult.usableArea?.toLocaleString() ?? 0} unit="sq. meters" icon={AreaChart} />
                        <ResultCard label="Estimated Panel Count" value={analysisResult.panelCount?.toLocaleString() ?? 0} unit="panels" icon={PanelTop} />
                        <ResultCard label="Potential Annual Generation" value={analysisResult.estimatedGeneration?.toLocaleString() ?? 0} unit="kWh" icon={Zap} />
                    </div>
                )}
            </CardContent>
        </Card>
      )}

    </div>
  );
}
