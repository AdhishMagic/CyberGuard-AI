import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Layout } from "@/components/Layout";
import { Settings as SettingsIcon, Globe, Bell, Shield, Trash2, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Settings = () => {
  const { toast } = useToast();
  const [monitoringFrequency, setMonitoringFrequency] = useState(5);
  const [alertThreshold, setAlertThreshold] = useState(75);
  const [realTimeAlerts, setRealTimeAlerts] = useState(true);
  const [autoReporting, setAutoReporting] = useState(false);
  const [newDomain, setNewDomain] = useState("");

  const [monitoredDomains] = useState([
    { name: "SBI", domain: "sbi.co.in", status: "active", threats: 0 },
    { name: "ICICI", domain: "icicibank.com", status: "active", threats: 2 },
    { name: "HDFC", domain: "hdfcbank.com", status: "active", threats: 0 },
    { name: "PNB", domain: "pnbindia.in", status: "active", threats: 5 },
    { name: "IRCTC", domain: "irctc.co.in", status: "active", threats: 0 },
    { name: "NIC", domain: "nic.in", status: "active", threats: 1 },
    { name: "Airtel", domain: "airtel.in", status: "active", threats: 0 },
    { name: "IOCL", domain: "iocl.com", status: "active", threats: 0 },
    { name: "BoB", domain: "bankofbaroda.in", status: "active", threats: 0 },
    { name: "RGCCI", domain: "rgcci.gov.in", status: "active", threats: 0 },
  ]);

  const saveSettings = () => {
    toast({
      title: "Settings Saved",
      description: "Your configuration has been updated successfully",
    });
  };

  const addDomain = () => {
    if (!newDomain) return;
    
    toast({
      title: "Domain Added",
      description: `${newDomain} has been added to monitoring list`,
    });
    setNewDomain("");
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Settings</h1>
          <p className="text-muted-foreground">
            Configure monitoring parameters and system preferences
          </p>
        </div>

        {/* Monitoring Configuration */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SettingsIcon className="w-5 h-5" />
              Monitoring Configuration
            </CardTitle>
            <CardDescription>
              Adjust how the system monitors and detects threats
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="frequency">Monitoring Frequency (minutes)</Label>
                <Input
                  id="frequency"
                  type="number"
                  value={monitoringFrequency}
                  onChange={(e) => setMonitoringFrequency(Number(e.target.value))}
                  min="1"
                  max="60"
                />
                <p className="text-xs text-muted-foreground">
                  How often to check for new suspicious domains
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="threshold">Alert Threshold (%)</Label>
                <Input
                  id="threshold"
                  type="number"
                  value={alertThreshold}
                  onChange={(e) => setAlertThreshold(Number(e.target.value))}
                  min="1"
                  max="100"
                />
                <p className="text-xs text-muted-foreground">
                  Risk score threshold for generating alerts
                </p>
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="real-time">Real-time Alerts</Label>
                  <p className="text-sm text-muted-foreground">
                    Send immediate notifications for high-risk detections
                  </p>
                </div>
                <Switch
                  id="real-time"
                  checked={realTimeAlerts}
                  onCheckedChange={setRealTimeAlerts}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="auto-report">Automatic Reporting</Label>
                  <p className="text-sm text-muted-foreground">
                    Generate weekly security reports automatically
                  </p>
                </div>
                <Switch
                  id="auto-report"
                  checked={autoReporting}
                  onCheckedChange={setAutoReporting}
                />
              </div>
            </div>

            <div className="flex justify-end">
              <Button onClick={saveSettings} className="bg-gradient-cyber text-white">
                Save Configuration
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Monitored Domains */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Monitored Organizations
            </CardTitle>
            <CardDescription>
              Manage the list of organizations being monitored for phishing attacks
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Add New Domain */}
            <div className="flex gap-4">
              <Input
                placeholder="Enter domain to monitor (e.g., example.com)"
                value={newDomain}
                onChange={(e) => setNewDomain(e.target.value)}
                className="flex-1"
              />
              <Button onClick={addDomain} variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Add Domain
              </Button>
            </div>

            <Separator />

            {/* Domain List */}
            <div className="grid gap-3">
              {monitoredDomains.map((org, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-lg border bg-card/50">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-cyber flex items-center justify-center">
                      <Globe className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold">{org.name}</div>
                      <div className="text-sm text-muted-foreground">{org.domain}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <Badge variant={org.status === "active" ? "secondary" : "outline"}>
                      {org.status}
                    </Badge>
                    
                    {org.threats > 0 ? (
                      <Badge variant="destructive" className="bg-destructive/20 text-destructive">
                        {org.threats} threats
                      </Badge>
                    ) : (
                      <Badge className="bg-secondary/20 text-secondary">
                        No threats
                      </Badge>
                    )}
                    
                    <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Model Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              AI Model Configuration
            </CardTitle>
            <CardDescription>
              Advanced settings for the machine learning detection engine
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-medium">Model Performance</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Current Accuracy:</span>
                    <span className="font-medium">99.7%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Model Version:</span>
                    <span className="font-medium">CyberGuard-v2.1.3</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Last Updated:</span>
                    <span className="font-medium">2024-11-15</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium">Detection Features</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">URL Similarity Analysis</span>
                    <Badge variant="secondary">Enabled</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">WHOIS Analysis</span>
                    <Badge variant="secondary">Enabled</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">SSL Certificate Validation</span>
                    <Badge variant="secondary">Enabled</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Content Analysis</span>
                    <Badge variant="secondary">Enabled</Badge>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-medium">Model Updates</h4>
                <p className="text-sm text-muted-foreground">
                  Automatically update the AI model with latest threat patterns
                </p>
              </div>
              <Button variant="outline">
                Check for Updates
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Settings;