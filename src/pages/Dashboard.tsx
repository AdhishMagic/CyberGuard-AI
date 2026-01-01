import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Shield, AlertTriangle, CheckCircle, TrendingUp, Brain, Download } from "lucide-react";
import { Layout } from "@/components/Layout";

const Dashboard = () => {
  // Mock data for demonstration
  const monitoredOrgs = [
    { name: "SBI", status: "safe", lastCheck: "2 min ago", threats: 0 },
    { name: "ICICI", status: "warning", lastCheck: "1 min ago", threats: 2 },
    { name: "HDFC", status: "safe", lastCheck: "3 min ago", threats: 0 },
    { name: "PNB", status: "danger", lastCheck: "30 sec ago", threats: 5 },
    { name: "IRCTC", status: "safe", lastCheck: "1 min ago", threats: 0 },
    { name: "NIC", status: "warning", lastCheck: "2 min ago", threats: 1 },
    { name: "Airtel", status: "safe", lastCheck: "1 min ago", threats: 0 },
    { name: "IOCL", status: "safe", lastCheck: "4 min ago", threats: 0 },
    { name: "BoB", status: "safe", lastCheck: "2 min ago", threats: 0 },
    { name: "RGCCI", status: "safe", lastCheck: "1 min ago", threats: 0 },
  ];

  const detectedThreats = [
    {
      domain: "sbi-secur3.net",
      target: "SBI",
      time: "2 min ago",
      score: 94,
      status: "phishing"
    },
    {
      domain: "pnb-verify.com",
      target: "PNB",
      time: "5 min ago",
      score: 87,
      status: "phishing"
    },
    {
      domain: "icici-update.org",
      target: "ICICI",
      time: "8 min ago",
      score: 73,
      status: "suspected"
    },
    {
      domain: "nic-portal.info",
      target: "NIC",
      time: "12 min ago",
      score: 68,
      status: "suspected"
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "safe":
        return <Badge className="bg-secondary/20 text-secondary border-secondary/30">Safe</Badge>;
      case "warning":
        return <Badge className="bg-warning/20 text-warning border-warning/30">Suspicious</Badge>;
      case "danger":
        return <Badge className="bg-destructive/20 text-destructive border-destructive/30">Threat Detected</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "safe":
        return <CheckCircle className="w-4 h-4 text-secondary" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-warning" />;
      case "danger":
        return <Shield className="w-4 h-4 text-destructive" />;
      default:
        return <Shield className="w-4 h-4" />;
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* AI/ML Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-gradient-cyber text-white border-0">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Brain className="w-4 h-4" />
                AI Model Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Active</div>
              <p className="text-xs opacity-80">99.7% Accuracy</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Detections</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,247</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                +12% this week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">True Positives</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-secondary">1,156</div>
              <p className="text-xs text-muted-foreground">92.7% Precision</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Active Threats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">8</div>
              <p className="text-xs text-muted-foreground">Requires attention</p>
            </CardContent>
          </Card>
        </div>

        {/* Live Monitoring Panel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Live Organization Monitoring
            </CardTitle>
            <CardDescription>
              Real-time security status for 10 critical sector organizations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {monitoredOrgs.map((org) => (
                <div key={org.name} className="p-4 rounded-lg border bg-card/50 hover:bg-card/80 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{org.name}</span>
                    {getStatusIcon(org.status)}
                  </div>
                  {getStatusBadge(org.status)}
                  <div className="mt-2 text-xs text-muted-foreground">
                    <div>Last check: {org.lastCheck}</div>
                    <div>Threats: {org.threats}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detection Results Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Threat Detections</CardTitle>
              <CardDescription>Suspicious domains detected by AI analysis</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Domain</TableHead>
                  <TableHead>Target Org</TableHead>
                  <TableHead>Detection Time</TableHead>
                  <TableHead>Risk Score</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {detectedThreats.map((threat, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-mono">{threat.domain}</TableCell>
                    <TableCell>{threat.target}</TableCell>
                    <TableCell className="text-muted-foreground">{threat.time}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={threat.score} className="w-16" />
                        <span className="text-sm font-medium">{threat.score}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={threat.status === "phishing" ? "destructive" : "secondary"}
                        className={threat.status === "phishing" ? "bg-destructive/20 text-destructive" : "bg-warning/20 text-warning"}
                      >
                        {threat.status === "phishing" ? "Phishing" : "Suspected"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* AI/ML Performance Metrics */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Model Performance</CardTitle>
              <CardDescription>Current AI/ML classification metrics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Accuracy</span>
                  <span className="font-medium">99.7%</span>
                </div>
                <Progress value={99.7} />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Precision</span>
                  <span className="font-medium">92.7%</span>
                </div>
                <Progress value={92.7} />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Recall</span>
                  <span className="font-medium">94.2%</span>
                </div>
                <Progress value={94.2} />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>F1-Score</span>
                  <span className="font-medium">93.4%</span>
                </div>
                <Progress value={93.4} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Detection Distribution</CardTitle>
              <CardDescription>Classification results breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/10">
                  <span className="text-sm font-medium">True Positives</span>
                  <span className="text-lg font-bold text-secondary">1,156</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm font-medium">True Negatives</span>
                  <span className="text-lg font-bold">8,943</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-warning/10">
                  <span className="text-sm font-medium">False Positives</span>
                  <span className="text-lg font-bold text-warning">91</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-destructive/10">
                  <span className="text-sm font-medium">False Negatives</span>
                  <span className="text-lg font-bold text-destructive">23</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;