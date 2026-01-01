import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Layout } from "@/components/Layout";
import { FileText, Download, Calendar, Archive, TrendingUp } from "lucide-react";

const Reports = () => {
  const reports = [
    {
      id: "RPT-2024-001",
      name: "Weekly Security Report - Week 47",
      type: "Weekly Summary",
      generatedDate: "2024-11-20",
      detections: 156,
      size: "2.4 MB",
      status: "ready"
    },
    {
      id: "RPT-2024-002", 
      name: "Phishing Campaign Analysis - PNB Targeted",
      type: "Incident Report",
      generatedDate: "2024-11-19",
      detections: 23,
      size: "1.8 MB",
      status: "ready"
    },
    {
      id: "RPT-2024-003",
      name: "Monthly Threat Intelligence - November",
      type: "Monthly Summary",
      generatedDate: "2024-11-18",
      detections: 892,
      size: "5.2 MB",
      status: "ready"
    },
    {
      id: "RPT-2024-004",
      name: "AI Model Performance Report - Q4",
      type: "Performance Analysis",
      generatedDate: "2024-11-15",
      detections: 2458,
      size: "3.1 MB",
      status: "ready"
    }
  ];

  const submissionFiles = [
    {
      name: "Submission_Set.xlsx",
      description: "Complete dataset with AI/ML results, detection metrics, and evidence summary",
      size: "8.7 MB",
      lastUpdated: "2 hours ago"
    },
    {
      name: "Evidence_Package.zip",
      description: "Screenshots, WHOIS data, DNS records, and technical evidence for all detections",
      size: "45.3 MB", 
      lastUpdated: "2 hours ago"
    },
    {
      name: "Model_Performance.pdf",
      description: "Detailed AI/ML model performance analysis with accuracy metrics and visualizations",
      size: "2.1 MB",
      lastUpdated: "1 day ago"
    }
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Reports & Evidence</h1>
          <p className="text-muted-foreground">
            Download comprehensive security reports and evidence packages for hackathon submission
          </p>
        </div>

        {/* Submission Ready Files */}
        <Card className="border-accent/30 bg-gradient-to-br from-card via-card to-accent/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              Hackathon Submission Files
            </CardTitle>
            <CardDescription>
              Ready-to-submit files with complete evidence and AI/ML results
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {submissionFiles.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-lg border bg-card/50 hover:bg-card/80 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <FileText className="w-5 h-5 text-accent" />
                      <h3 className="font-semibold">{file.name}</h3>
                      <Badge variant="secondary" className="bg-accent/20 text-accent">
                        Submission Ready
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{file.description}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>Size: {file.size}</span>
                      <span>Updated: {file.lastUpdated}</span>
                    </div>
                  </div>
                  <Button className="bg-gradient-cyber text-white hover:opacity-90">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Statistics Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Reports Generated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">47</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Evidence Files</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,247</div>
              <p className="text-xs text-muted-foreground">Screenshots & data</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">182 GB</div>
              <p className="text-xs text-muted-foreground">Evidence storage</p>
            </CardContent>
          </Card>
        </div>

        {/* Reports Archive */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Archive className="w-5 h-5" />
                Report Archive
              </CardTitle>
              <CardDescription>Historical security reports and evidence packages</CardDescription>
            </div>
            <Button variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              Generate New Report
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Report ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Generated</TableHead>
                  <TableHead>Detections</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell className="font-mono text-sm">{report.id}</TableCell>
                    <TableCell className="font-medium">{report.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{report.type}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{report.generatedDate}</TableCell>
                    <TableCell>{report.detections}</TableCell>
                    <TableCell className="text-muted-foreground">{report.size}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Download className="w-3 h-3 mr-1" />
                          PDF
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="w-3 h-3 mr-1" />
                          Excel
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Evidence Categories */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Evidence Types Available</CardTitle>
              <CardDescription>Comprehensive evidence collection for detected threats</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { type: "Screenshots", count: 1247, description: "Full page captures of suspicious sites" },
                { type: "WHOIS Records", count: 892, description: "Domain registration information" },
                { type: "DNS Records", count: 1156, description: "Complete DNS lookup data" },
                { type: "SSL Certificates", count: 934, description: "Certificate chain and validation info" },
                { type: "HTTP Headers", count: 1089, description: "Server response headers analysis" }
              ].map((evidence, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <span className="font-medium">{evidence.type}</span>
                    <p className="text-xs text-muted-foreground">{evidence.description}</p>
                  </div>
                  <Badge variant="secondary">{evidence.count}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Export Options</CardTitle>
              <CardDescription>Multiple formats for different use cases</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <FileText className="w-4 h-4 mr-3" />
                <div className="text-left">
                  <div className="font-medium">Detailed PDF Report</div>
                  <div className="text-xs text-muted-foreground">Complete analysis with visualizations</div>
                </div>
              </Button>
              
              <Button variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-3" />
                <div className="text-left">
                  <div className="font-medium">Excel Workbook</div>
                  <div className="text-xs text-muted-foreground">Raw data for further analysis</div>
                </div>
              </Button>
              
              <Button variant="outline" className="w-full justify-start">
                <Archive className="w-4 h-4 mr-3" />
                <div className="text-left">
                  <div className="font-medium">Evidence Archive</div>
                  <div className="text-xs text-muted-foreground">ZIP with all supporting files</div>
                </div>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Reports;