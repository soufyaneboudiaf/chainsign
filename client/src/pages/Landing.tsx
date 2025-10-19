import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Lock, Zap, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { ThemeToggle } from "@/components/ThemeToggle";
import heroImage from "@assets/generated_images/Hero_blockchain_document_flow_97a987a8.png";

export default function Landing() {
  const features = [
    {
      icon: Shield,
      title: "Blockchain Security",
      description: "Every signature is stored immutably on the blockchain with cryptographic proof",
    },
    {
      icon: Zap,
      title: "Instant Verification",
      description: "Verify document authenticity instantly with transparent blockchain records",
    },
    {
      icon: Lock,
      title: "Encrypted & Private",
      description: "Your documents are encrypted and only signature hashes are stored on-chain",
    },
  ];

  const steps = [
    { number: "1", title: "Upload Document", description: "Upload your PDF, DOCX, or TXT file" },
    { number: "2", title: "Create Signature", description: "Type, draw, or upload your signature" },
    { number: "3", title: "Blockchain Proof", description: "Connect wallet and verify on blockchain" },
  ];

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">BlockSign</span>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link href="/dashboard">
              <Button data-testid="button-get-started">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl font-bold leading-tight">
                Sign Documents with
                <span className="text-primary"> Blockchain</span> Verification
              </h1>
              <p className="text-xl text-muted-foreground">
                Secure, transparent, and permanent document signing powered by blockchain technology.
                Every signature is cryptographically verified and stored immutably.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link href="/dashboard">
                  <Button size="lg" data-testid="button-start-signing">
                    Start Signing
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" data-testid="button-learn-more">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden">
              <img
                src={heroImage}
                alt="Blockchain document signing visualization"
                className="w-full h-auto"
              />
            </div>
          </div>
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why BlockSign?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Traditional signatures can be forged. Blockchain signatures cannot.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index}>
                  <CardContent className="pt-6 space-y-4">
                    <div className="p-3 rounded-lg bg-primary/10 w-fit">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">How It Works</h2>
              <p className="text-muted-foreground">
                Three simple steps to secure your documents forever
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {steps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold">
                      {step.number}
                    </div>
                    <h3 className="text-xl font-semibold">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-border" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold">Ready to Get Started?</h2>
            <p className="text-xl opacity-90">
              Join thousands of users securing their documents with blockchain technology
            </p>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="bg-background text-foreground hover:bg-background/90" data-testid="button-cta-start">
                Start Signing Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center text-muted-foreground">
          <p>&copy; 2025 BlockSign. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
