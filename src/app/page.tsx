import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, Leaf, Sun, Zap, ScanEye, CloudSun, Users, FileDown, Wallet } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const featureCards = [
  {
    icon: Sun,
    title: 'Real-Time Monitoring',
    description: 'Track your solar energy generation and consumption live from our intuitive dashboard.',
  },
  {
    icon: BarChart3,
    title: 'Insightful Analytics',
    description: 'Visualize your daily and weekly energy trends to understand your production patterns.',
  },
  {
    icon: Zap,
    title: 'Intelligent Alerts',
    description: 'Receive smart alerts about your system\'s performance to stay informed.',
  },
  {
    icon: ScanEye,
    title: 'AI Area Analyzer',
    description: 'Analyze rooftop images to estimate solar potential, cost, and payback period instantly.',
  },
  {
    icon: CloudSun,
    title: 'Smart Weather Integration',
    description: 'Get real-time weather data and see its impact on your solar efficiency.',
  },
   {
    icon: Users,
    title: 'Community Comparison',
    description: 'Benchmark your energy performance against other universities and campuses.',
  },
  {
    icon: Wallet,
    title: 'Smart Benefits Summary',
    description: 'Instantly see your total money saved, CO₂ reduced, and equivalent trees planted.',
  },
  {
    icon: FileDown,
    title: 'Automated Reporting',
    description: 'Download comprehensive monthly performance and savings reports in one click.',
  },
];

export default function HomePage() {
  const bgImage = PlaceHolderImages.find(img => img.id === 'solar-panels-background');

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Sun className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold">Solaris Monitor</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32">
           {bgImage && (
            <Image
              src={bgImage.imageUrl}
              alt={bgImage.description}
              fill
              className="object-cover"
              data-ai-hint={bgImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />
          <div className="container relative mx-auto px-4 text-center text-foreground">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Monitor Your Solar Energy with Intelligence
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Solaris Monitor provides real-time insights into your solar energy usage, savings, and environmental impact.
            </p>
            <div className="mt-10">
              <Button size="lg" asChild>
                <Link href="/signup">Get Started for Free</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-muted py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h2 className="text-3xl font-bold">Why Solaris Monitor?</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Everything you need to optimize your solar energy usage.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {featureCards.map((feature, index) => (
                <Card key={index} className="flex flex-col">
                  <CardHeader className="items-center">
                    <div className="mb-4 rounded-full bg-primary/10 p-3">
                      <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="container mx-auto flex items-center justify-between p-6">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Solaris Monitor. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
             <Link href="/login" className="text-sm text-muted-foreground hover:text-primary">
              Login
            </Link>
             <Link href="/signup" className="text-sm text-muted-foreground hover:text-primary">
              Sign up
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
