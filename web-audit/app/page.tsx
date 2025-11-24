"use client"
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Check, AlertTriangle, X } from 'lucide-react';

export default function Home() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!url) return;
    
    setLoading(true);
    setError('');
    setResults(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Analysis failed');
      }

      setResults(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBadge = (score: number) => {
    if (score >= 90) return <Badge className="bg-green-600">Excellent</Badge>;
    if (score >= 70) return <Badge className="bg-yellow-600">Good</Badge>;
    return <Badge variant="destructive">Needs Work</Badge>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-10"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLW9wYWNpdHk9IjAuMDUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-24">
          <div className="text-center space-y-6">
            <h1 className="text-6xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              WebAudit AI
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Get instant insights into SEO, accessibility, performance, and user experience — powered by advanced web analysis
            </p>

            <div className="max-w-2xl mx-auto mt-8">
              <div className="flex gap-3 p-2 bg-white rounded-2xl shadow-lg border border-slate-200">
                <input
                  type="url"
                  placeholder="https://example.com"
                  className="flex-1 px-6 py-4 bg-transparent text-lg outline-none"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                  disabled={loading}
                />
                <button
                  onClick={handleSubmit}
                  disabled={loading || !url}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    'Audit Website'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        </div>
      )}

      {/* Results Section */}
      {results && (
        <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
          {/* Score Card */}
          <Card className="border-2 shadow-xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-3xl">Overall Score</CardTitle>
                  <CardDescription className="text-base mt-2">
                    Analysis for: <span className="font-mono text-sm">{results.url}</span>
                  </CardDescription>
                </div>
                <div className="text-center">
                  <div className={`text-6xl font-bold ${getScoreColor(results.score)}`}>
                    {results.score}
                  </div>
                  <div className="text-slate-500 text-sm mt-1">out of 100</div>
                  <div className="mt-2">{getScoreBadge(results.score)}</div>
                </div>
              </div>
              <Progress value={results.score} className="mt-4 h-3" />
            </CardHeader>
          </Card>

          {/* Detailed Metrics */}
          <Tabs defaultValue="seo" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3 h-12">
              <TabsTrigger value="seo" className="text-base">SEO</TabsTrigger>
              <TabsTrigger value="accessibility" className="text-base">Accessibility</TabsTrigger>
              <TabsTrigger value="performance" className="text-base">Performance</TabsTrigger>
            </TabsList>

            <TabsContent value="seo" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Search Engine Optimization</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <MetricRow 
                    label="Page Title" 
                    value={results.seo.title}
                    status={results.seo.title !== 'Missing' ? 'good' : 'bad'}
                  />
                  <MetricRow 
                    label="Meta Description" 
                    value={results.seo.metaDescription}
                    status={results.seo.metaDescription !== 'Missing' ? 'good' : 'bad'}
                  />
                  <MetricRow 
                    label="H1 Heading" 
                    value={results.seo.h1Text || 'Missing'}
                    status={results.seo.h1Count === 1 ? 'good' : 'bad'}
                    detail={`Count: ${results.seo.h1Count}`}
                  />
                  <MetricRow 
                    label="Canonical URL" 
                    value={results.seo.canonicalUrl}
                    status={results.seo.canonicalUrl !== 'Missing' ? 'good' : 'warning'}
                  />
                  <MetricRow 
                    label="Image Alt Text" 
                    value={`${results.seo.totalImages - results.seo.imgWithoutAlt}/${results.seo.totalImages} optimized`}
                    status={results.seo.imgWithoutAlt === 0 ? 'good' : 'warning'}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="accessibility" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Accessibility Standards</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <MetricRow 
                    label="Images with Alt Text" 
                    value={`${results.seo.totalImages - results.accessibility.missingAltText}/${results.seo.totalImages}`}
                    status={results.accessibility.missingAltText === 0 ? 'good' : 'bad'}
                  />
                  <MetricRow 
                    label="ARIA Labels" 
                    value={`${results.accessibility.ariaLabels} elements`}
                    status={results.accessibility.ariaLabels > 0 ? 'good' : 'warning'}
                  />
                  <MetricRow 
                    label="Form Labels" 
                    value={results.accessibility.forms === 0 ? 'No forms' : `${results.accessibility.formLabels}/${results.accessibility.forms}`}
                    status={results.accessibility.formLabels === results.accessibility.forms ? 'good' : 'warning'}
                  />
                  <MetricRow 
                    label="Heading Structure" 
                    value={`H1: ${results.accessibility.headingStructure.h1}, H2: ${results.accessibility.headingStructure.h2}, H3: ${results.accessibility.headingStructure.h3}`}
                    status={results.accessibility.headingStructure.h1 > 0 ? 'good' : 'bad'}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <MetricRow 
                    label="Page Size" 
                    value={results.performance.pageSize}
                    status="good"
                  />
                  <MetricRow 
                    label="JavaScript Files" 
                    value={`${results.performance.totalScripts} files`}
                    status={results.performance.totalScripts < 15 ? 'good' : 'warning'}
                  />
                  <MetricRow 
                    label="Stylesheets" 
                    value={`${results.performance.totalStylesheets} files`}
                    status={results.performance.totalStylesheets < 5 ? 'good' : 'warning'}
                  />
                  <MetricRow 
                    label="External Resources" 
                    value={`${results.performance.externalResources} resources`}
                    status="good"
                  />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Recommendations */}
          {results.recommendations.length > 0 && (
            <Card className="border-orange-200 bg-orange-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {results.recommendations.map((rec: string, i: number) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-orange-600 text-white flex items-center justify-center text-sm font-semibold mt-0.5">
                        {i + 1}
                      </div>
                      <span className="text-slate-700 flex-1">{rec}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}

function MetricRow({ label, value, status, detail }: { label: string; value: string; status: 'good' | 'warning' | 'bad'; detail?: string }) {
  const icons = {
    good: <Check className="w-5 h-5 text-green-600" />,
    warning: <AlertTriangle className="w-5 h-5 text-yellow-600" />,
    bad: <X className="w-5 h-5 text-red-600" />
  };

  return (
    <div className="flex items-center justify-between py-3 border-b last:border-0">
      <div>
        <div className="font-medium text-slate-900">{label}</div>
        {detail && <div className="text-sm text-slate-500">{detail}</div>}
      </div>
      <div className="flex items-center gap-3">
        <span className="text-slate-700 text-sm max-w-md truncate">{value}</span>
        {icons[status]}
      </div>
    </div>
  );
}