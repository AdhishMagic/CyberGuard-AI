import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Layout } from "@/components/Layout";
import { Search, Shield, AlertTriangle, CheckCircle, Download, Globe, Lock, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const URLChecker = () => {
  const [url, setUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { toast } = useToast();

  const analyzeURL = async () => {
    if (!url) {
      toast({
        title: "Error",
        description: "Please enter a URL to analyze",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate analysis delay
    setTimeout(() => {
      // Mock analysis result
      const mockResult = {
        url: url,
        verdict: Math.random() > 0.7 ? "phishing" : Math.random() > 0.4 ? "suspicious" : "legitimate",
        riskScore: Math.floor(Math.random() * 100),
        whois: {
          registrar: "GoDaddy.com, LLC",
          createdDate: "2023-11-15",
          expiryDate: "2024-11-15",
          country: "US"
        },
        technical: {
          ip: "192.168.1.100",
          ssl: true,
          sslIssuer: "Let's Encrypt",
          responseTime: "150ms"
        },
        analysis: {
          domainAge: "2 months",
          suspiciousKeywords: ["secure", "verify", "update"],
          similarityScore: 85,
          reputation: "Unknown"
        }
      };
      
      setResult(mockResult);
      setIsAnalyzing(false);
      
      toast({
        title: "Analysis Complete",
        description: `URL analyzed with ${mockResult.riskScore}% risk score`,
      });
    }, 2000);
  };

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case "legitimate":
        return "text-secondary";
      case "suspicious":
        return "text-warning";
      case "phishing":
        return "text-destructive";
      default:
        return "text-muted-foreground";
    }
  };

  const getVerdictIcon = (verdict: string) => {
    switch (verdict) {
      case "legitimate":
        return <CheckCircle className="w-5 h-5 text-secondary" />;
      case "suspicious":
        return <AlertTriangle className="w-5 h-5 text-warning" />;
      case "phishing":
        return <Shield className="w-5 h-5 text-destructive" />;
      default:
        return <Search className="w-5 h-5" />;
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">Manual URL Security Checker</h1>
          <p className="text-muted-foreground">
            Enter any domain or URL to analyze its security risk using our AI detection system
          </p>
        </div>

        {/* URL Input */}
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5" />
              URL Analysis
            </CardTitle>
            <CardDescription>
              Enter a domain name or full URL for comprehensive security analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Input
                placeholder="https://example.com or example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="flex-1"
                disabled={isAnalyzing}
              />
              <Button 
                onClick={analyzeURL} 
                disabled={isAnalyzing}
                className="bg-gradient-cyber text-white"
              >
                {isAnalyzing ? "Analyzing..." : "Analyze"}
              </Button>
            </div>
            
            {isAnalyzing && (
              <div className="mt-4 space-y-2">
                <Progress value={66} />
                <p className="text-sm text-muted-foreground text-center">
                  Running AI analysis... This may take a few seconds
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results */}
        {result && (
          <div className="space-y-6">
            {/* Verdict Card */}
            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {getVerdictIcon(result.verdict)}
                  Security Verdict
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <div className={`text-3xl font-bold ${getVerdictColor(result.verdict)}`}>
                    {result.verdict.toUpperCase()}
                  </div>
                  
                  <div className="flex items-center justify-center gap-4">
                    <span className="text-sm text-muted-foreground">Risk Score:</span>
                    <div className="flex items-center gap-2">
                      <Progress value={result.riskScore} className="w-32" />
                      <span className="text-lg font-bold">{result.riskScore}%</span>
                    </div>
                  </div>

                  <Badge 
                    variant={result.verdict === "legitimate" ? "secondary" : "destructive"}
                    className={
                      result.verdict === "legitimate" 
                        ? "bg-secondary/20 text-secondary" 
                        : result.verdict === "suspicious"
                        ? "bg-warning/20 text-warning"
                        : "bg-destructive/20 text-destructive"
                    }
                  >
                    {result.verdict === "legitimate" ? "Safe to Visit" : 
                     result.verdict === "suspicious" ? "Proceed with Caution" : 
                     "Do Not Visit"}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Technical Details */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* WHOIS Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-5 h-5" />
                    Domain Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Registrar:</span>
                    <span className="font-medium">{result.whois.registrar}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Created:</span>
                    <span className="font-medium">{result.whois.createdDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Expires:</span>
                    <span className="font-medium">{result.whois.expiryDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Country:</span>
                    <span className="font-medium">{result.whois.country}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Technical Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="w-5 h-5" />
                    Technical Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">IP Address:</span>
                    <span className="font-mono">{result.technical.ip}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">SSL Certificate:</span>
                    <span className={result.technical.ssl ? "text-secondary" : "text-destructive"}>
                      {result.technical.ssl ? "Valid" : "Invalid"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">SSL Issuer:</span>
                    <span className="font-medium">{result.technical.sslIssuer}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Response Time:</span>
                    <span className="font-medium">{result.technical.responseTime}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Analysis Results */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Security Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Domain Age:</span>
                    <span className="font-medium">{result.analysis.domainAge}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Similarity Score:</span>
                    <span className="font-medium">{result.analysis.similarityScore}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Reputation:</span>
                    <span className="font-medium">{result.analysis.reputation}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Suspicious Keywords:</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {result.analysis.suspiciousKeywords.map((keyword: string, index: number) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Action Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    Download Report
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground mb-4">
                    Generate comprehensive evidence report with screenshots and technical details
                  </p>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full">
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF Report
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Download className="w-4 h-4 mr-2" />
                      Export to Excel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default URLChecker;