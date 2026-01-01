import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, Eye, FileText, Brain, Zap, Globe, Activity, Search } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/cyber-hero.jpg";

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-primary/20" />
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 mb-6">
              <Brain className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium text-accent">AI-Powered Detection</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-accent to-secondary bg-clip-text text-transparent">
              CyberGuard AI
            </h1>
            
            <h2 className="text-2xl md:text-3xl text-muted-foreground mb-8 max-w-4xl mx-auto">
              Advanced Phishing Detection & Monitoring for Critical Sectors
            </h2>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
              Protecting banking, government, and telecom organizations with real-time AI-powered 
              threat detection and comprehensive security monitoring.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button asChild size="lg" className="bg-gradient-cyber text-white hover:opacity-90 glow-accent">
              <Link to="/dashboard">
                <Activity className="w-5 h-5 mr-2" />
                Start Monitoring
              </Link>
            </Button>
            
            <Button asChild variant="outline" size="lg" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              <Link to="/checker">
                <Search className="w-5 h-5 mr-2" />
                Check URL
              </Link>
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-accent/20 hover:border-accent/40 transition-all duration-300">
              <div className="w-12 h-12 rounded-lg bg-gradient-safe flex items-center justify-center mb-4 mx-auto">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Live Monitoring</h3>
              <p className="text-sm text-muted-foreground">
                Continuous surveillance of 10 critical sector organizations with real-time threat detection
              </p>
            </Card>
            
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-accent/20 hover:border-accent/40 transition-all duration-300">
              <div className="w-12 h-12 rounded-lg bg-gradient-cyber flex items-center justify-center mb-4 mx-auto">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">AI Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Advanced machine learning algorithms with precision scoring and detailed risk assessment
              </p>
            </Card>
            
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-accent/20 hover:border-accent/40 transition-all duration-300">
              <div className="w-12 h-12 rounded-lg bg-gradient-threat flex items-center justify-center mb-4 mx-auto">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Evidence Reports</h3>
              <p className="text-sm text-muted-foreground">
                Comprehensive PDF and Excel reports with screenshots, WHOIS, and technical evidence
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Protected Organizations */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto px-6">
          <h3 className="text-2xl font-bold text-center mb-12">Protected Organizations</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {["SBI", "ICICI", "HDFC", "PNB", "IRCTC", "NIC", "Airtel", "IOCL", "BoB", "RGCCI"].map((org) => (
              <div key={org} className="text-center p-4 rounded-lg bg-card/30 border border-border/50">
                <div className="w-12 h-12 rounded-full bg-gradient-cyber flex items-center justify-center mx-auto mb-2">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium">{org}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;