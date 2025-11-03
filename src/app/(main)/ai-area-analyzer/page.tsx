'use client';

import { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { fetchRoofAnalysis, fetchRoofCostAnalysis } from '@/app/actions';
import type { RoofAnalysis } from '@/lib/types';
import { UploadCloud, Image as ImageIcon, Loader2, AreaChart, CircleDollarSign, Calendar, Zap, Sun } from 'lucide-react';
import Image from 'next/image';

type AnalysisResult = RoofAnalysis & {
    setupCost?: number;
    paybackPeriod?: number;
}

const ResultCard = ({ label, value, icon: Icon }: { label: string, value: string | number, icon: React.ElementType }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{label}</CardTitle>
            <Icon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
        </CardContent>
    </Card>
)

export default function AiAreaAnalyzerPage() {
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    const onDrop = (acceptedFiles: File[]) => {
        const selectedFile = acceptedFiles[0];
        if (selectedFile && selectedFile.type.startsWith('image/')) {
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
            setAnalysisResult(null);
            setError(null);
        } else {
            setError("Please upload a valid image file.");
        }
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'image/*': ['.jpeg', '.png', '.jpg'] },
        multiple: false
    });
    
    const handleAnalyze = async () => {
        if (!file) return;

        setIsLoading(true);
        setError(null);

        try {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onloadend = async () => {
                const base64data = reader.result as string;
                
                const analysisRes = await fetchRoofAnalysis({ photoDataUri: base64data });

                if (analysisRes.usableArea > 0) {
                     const costRes = await fetchRoofCostAnalysis({
                        panelCount: analysisRes.panelCount,
                        estimatedGeneration: analysisRes.estimatedGeneration
                    });

                    setAnalysisResult({
                        ...analysisRes,
                        id: new Date().toISOString(), // mock id
                        imageUrl: base64data,
                        analysisDate: new Date(),
                        ...costRes,
                    });
                } else {
                    setAnalysisResult(analysisRes); // Show 0 results if not a valid roof
                }
            };
        } catch (err) {
            console.error(err);
            setError("An error occurred during analysis. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">AI Area Analyzer</h1>
      <Card>
        <CardHeader>
          <CardTitle>Upload Rooftop or Area Image</CardTitle>
          <CardDescription>Upload a satellite or drone image of a rooftop or open area to analyze its solar potential.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
             <div {...getRootProps()} className={`border-2 border-dashed rounded-lg p-10 text-center cursor-pointer ${isDragActive ? 'border-primary bg-primary/10' : 'border-border'}`}>
                <input {...getInputProps()} />
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <UploadCloud className="h-10 w-10" />
                    {isDragActive ?
                        <p>Drop the image here...</p> :
                        <p>Drag & drop an image here, or click to select</p>
                    }
                </div>
            </div>
            {preview && (
                <div className="mt-4 flex flex-col items-center gap-4">
                   <div className="relative w-full max-w-md aspect-video rounded-lg overflow-hidden border">
                     <Image src={preview} alt="Image preview" layout="fill" objectFit="cover" />
                   </div>
                    <Button onClick={handleAnalyze} disabled={isLoading}>
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Zap className="mr-2 h-4 w-4" />}
                        Analyze Potential
                    </Button>
                </div>
            )}
            {error && <p className="text-destructive text-sm text-center">{error}</p>}
        </CardContent>
      </Card>
      
      {analysisResult && (
        <Card>
            <CardHeader>
                <CardTitle>Analysis Results</CardTitle>
                <CardDescription>Based on the provided image, here's the estimated solar potential.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <ResultCard label="Usable Area" value={`${analysisResult.usableArea} m²`} icon={AreaChart} />
                <ResultCard label="Est. Panel Count" value={analysisResult.panelCount} icon={Sun} />
                <ResultCard label="Est. Monthly Generation" value={`${analysisResult.estimatedGeneration} kWh`} icon={Zap} />
                <ResultCard label="Est. Setup Cost" value={`PKR ${analysisResult.setupCost?.toLocaleString() ?? 'N/A'}`} icon={CircleDollarSign} />
                <ResultCard label="Est. Payback Period" value={`${analysisResult.paybackPeriod ?? 'N/A'} years`} icon={Calendar} />
            </CardContent>
        </Card>
      )}
    </div>
  );
}
