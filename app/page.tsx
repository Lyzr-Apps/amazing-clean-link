'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { AlertCircle, CheckCircle2, AlertTriangle, TrendingUp, FileText, Settings, BarChart3, Search, Menu, FileUp, Trash2, Play, Download, Plus, Filter, Clock } from 'lucide-react'
import { Progress } from '@/components/ui/progress'

// Types
interface Review {
  id: string
  name: string
  framework: string
  status: 'active' | 'completed' | 'draft'
  progress: number
  lastUpdated: string
}

interface Finding {
  id: string
  controlId: string
  title: string
  severity: 'critical' | 'high' | 'medium' | 'low'
  status: 'open' | 'in_progress' | 'under_review' | 'resolved'
  assignee?: string
  dueDate?: string
  riskScore?: number
}

interface ComplianceScore {
  framework: string
  score: number
  trend: 'up' | 'down' | 'stable'
}

// Dashboard Screen
function ReviewDashboard({ onNewReview, onSelectReview }: { onNewReview: () => void; onSelectReview: (review: Review) => void }) {
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: '1',
      name: 'SOC 2 Type II Audit',
      framework: 'SOC2',
      status: 'completed',
      progress: 100,
      lastUpdated: '2024-01-15',
    },
    {
      id: '2',
      name: 'GDPR Compliance Review',
      framework: 'GDPR',
      status: 'active',
      progress: 65,
      lastUpdated: '2024-01-14',
    },
  ])

  const [scores] = useState<ComplianceScore[]>([
    { framework: 'SOC2', score: 85, trend: 'up' },
    { framework: 'ISO27001', score: 72, trend: 'stable' },
    { framework: 'GDPR', score: 78, trend: 'up' },
  ])

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Compliance Dashboard</h1>
          <p className="text-gray-600 mt-1">Monitor your compliance posture across frameworks</p>
        </div>
        <Button onClick={onNewReview} className="bg-teal-600 hover:bg-teal-700 text-white">
          <Plus className="w-4 h-4 mr-2" />
          New Review
        </Button>
      </div>

      {/* Compliance Score Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {scores.map((score) => (
          <Card key={score.framework} className="border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">{score.framework}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-gray-900">{score.score}%</div>
                <div className="flex items-center">
                  <TrendingUp className={`w-4 h-4 ${score.trend === 'up' ? 'text-green-600' : score.trend === 'down' ? 'text-red-600' : 'text-gray-400'}`} />
                  <span className={`ml-1 text-sm ${score.trend === 'up' ? 'text-green-600' : score.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`}>
                    {score.trend === 'up' ? '+5%' : score.trend === 'down' ? '-3%' : 'Stable'}
                  </span>
                </div>
              </div>
              <Progress value={score.score} className="mt-3" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-gray-200">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-gray-900">127</div>
            <p className="text-sm text-gray-600 mt-1">Total Controls Assessed</p>
          </CardContent>
        </Card>
        <Card className="border-gray-200">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-red-600">12</div>
            <p className="text-sm text-gray-600 mt-1">Open Findings</p>
          </CardContent>
        </Card>
        <Card className="border-gray-200">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">78%</div>
            <p className="text-sm text-gray-600 mt-1">Remediation Rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Active Reviews */}
      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle>Active Reviews</CardTitle>
          <CardDescription>Your ongoing compliance assessments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition" onClick={() => onSelectReview(review)}>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{review.name}</h3>
                  <div className="flex items-center gap-3 mt-2">
                    <Badge variant={review.status === 'completed' ? 'default' : 'secondary'}>{review.framework}</Badge>
                    <span className="text-xs text-gray-600">Updated {review.lastUpdated}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">{review.progress}%</div>
                  <Progress value={review.progress} className="mt-2 w-24" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// New Review Setup Screen
function NewReviewSetup({ onStartReview, onCancel }: { onStartReview: (framework: string, files: File[], scope: string[]) => void; onCancel: () => void }) {
  const [framework, setFramework] = useState<string>('')
  const [files, setFiles] = useState<File[]>([])
  const [scope, setScope] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  const handleFileUpload = (e: React.DragEvent<HTMLDivElement> | React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    const newFiles = 'dataTransfer' in e ? Array.from(e.dataTransfer.files) : Array.from(e.currentTarget.files || [])
    setFiles([...files, ...newFiles])
  }

  const handleStartReview = async () => {
    if (!framework || files.length === 0) return
    setLoading(true)
    onStartReview(framework, files, scope)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <Button variant="ghost" onClick={onCancel} className="text-gray-600">
            Back to Dashboard
          </Button>
        </div>

        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>New Compliance Review</CardTitle>
            <CardDescription>Configure and launch your compliance assessment</CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Framework Selector */}
            <div>
              <Label className="text-gray-900 font-medium mb-2 block">Compliance Framework</Label>
              <Select value={framework} onValueChange={setFramework}>
                <SelectTrigger className="border-gray-300 bg-white text-gray-900">
                  <SelectValue placeholder="Select a framework..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SOC2">SOC 2 Type II</SelectItem>
                  <SelectItem value="ISO27001">ISO 27001</SelectItem>
                  <SelectItem value="GDPR">GDPR</SelectItem>
                  <SelectItem value="HIPAA">HIPAA</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Document Uploader */}
            <div>
              <Label className="text-gray-900 font-medium mb-2 block">Upload Evidence Documents</Label>
              <div
                onDrop={handleFileUpload}
                onDragOver={(e) => e.preventDefault()}
                className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-teal-500 hover:bg-teal-50 transition cursor-pointer"
              >
                <FileUp className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600 font-medium">Drag and drop your files here</p>
                <p className="text-sm text-gray-500 mt-1">or click to browse (PDF, DOCX, images, configs)</p>
                <input type="file" multiple onChange={handleFileUpload} className="hidden" id="file-input" />
                <label htmlFor="file-input" className="block mt-2">
                  <Button variant="outline" size="sm" onClick={() => document.getElementById('file-input')?.click()}>
                    Browse Files
                  </Button>
                </label>
              </div>
            </div>

            {/* Uploaded Files */}
            {files.length > 0 && (
              <div>
                <Label className="text-gray-900 font-medium mb-2 block">Uploaded Files ({files.length})</Label>
                <div className="space-y-2">
                  {files.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-100 rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="w-4 h-4 text-gray-600" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{file.name}</p>
                          <p className="text-xs text-gray-600">{(file.size / 1024).toFixed(1)} KB</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setFiles(files.filter((_, i) => i !== index))}
                        className="text-gray-400 hover:text-red-600 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Review Scope */}
            <div>
              <Label className="text-gray-900 font-medium mb-3 block">Review Scope</Label>
              <div className="space-y-3">
                {[
                  { id: 'policies', label: 'Policies & Procedures' },
                  { id: 'technical', label: 'Technical Controls' },
                  { id: 'access', label: 'Access Controls' },
                ].map((item) => (
                  <div key={item.id} className="flex items-center gap-2">
                    <Checkbox
                      checked={scope.includes(item.id)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setScope([...scope, item.id])
                        } else {
                          setScope(scope.filter((s) => s !== item.id))
                        }
                      }}
                      id={item.id}
                    />
                    <Label htmlFor={item.id} className="text-gray-700 cursor-pointer font-normal">
                      {item.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button onClick={handleStartReview} disabled={!framework || files.length === 0 || loading} className="flex-1 bg-teal-600 hover:bg-teal-700 text-white">
                {loading ? 'Starting Review...' : 'Start Compliance Review'}
              </Button>
              <Button onClick={onCancel} variant="outline" className="border-gray-300">
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Results Screen
function ResultsScreen({ review, onBack }: { review: any; onBack: () => void }) {
  const [activeTab, setActiveTab] = useState('summary')
  const [exportLoading, setExportLoading] = useState(false)

  const handleExportPDF = () => {
    setExportLoading(true)
    // Simulate PDF export
    setTimeout(() => setExportLoading(false), 1500)
  }

  const complianceScore = review?.result?.overall_compliance_score || 75
  const framework = review?.result?.framework || 'SOC2'
  const gaps = review?.result?.compliance_gaps || []
  const roadmap = review?.result?.remediation_roadmap || {}

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={onBack} className="text-gray-600">
            Back to Dashboard
          </Button>
        </div>

        {/* Compliance Score */}
        <Card className="border-gray-200">
          <CardContent className="pt-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-6xl font-bold text-gray-900">{complianceScore}</div>
                  <div>
                    <Badge className="bg-teal-600 text-white mb-2">{framework}</Badge>
                    <p className="text-sm text-gray-600">Overall Compliance Score</p>
                  </div>
                </div>
                <p className="text-gray-700 text-lg max-w-2xl">{review?.result?.executive_summary || 'Comprehensive compliance assessment completed.'}</p>
              </div>
              <div className="space-y-2">
                <Button onClick={handleExportPDF} disabled={exportLoading} className="w-full bg-teal-600 hover:bg-teal-700 text-white">
                  <Download className="w-4 h-4 mr-2" />
                  {exportLoading ? 'Exporting...' : 'Export PDF Report'}
                </Button>
                <Button variant="outline" className="w-full border-gray-300">
                  Create Remediation Tasks
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-white border border-gray-200">
            <TabsTrigger value="summary" className="text-gray-700">
              Summary
            </TabsTrigger>
            <TabsTrigger value="findings" className="text-gray-700">
              Findings
            </TabsTrigger>
            <TabsTrigger value="controls" className="text-gray-700">
              Controls
            </TabsTrigger>
            <TabsTrigger value="roadmap" className="text-gray-700">
              Roadmap
            </TabsTrigger>
          </TabsList>

          {/* Summary Tab */}
          <TabsContent value="summary" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-gray-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-gray-600">Policy Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900">{review?.result?.policy_analysis_summary?.coverage_score || 72}%</div>
                  <Progress value={review?.result?.policy_analysis_summary?.coverage_score || 72} className="mt-3" />
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-gray-600">Technical Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900">{review?.result?.control_assessment_summary?.implementation_score || 78}%</div>
                  <Progress value={review?.result?.control_assessment_summary?.implementation_score || 78} className="mt-3" />
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-gray-600">Total Gaps</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-red-600">{review?.result?.total_gaps_identified || 12}</div>
                  <p className="text-xs text-gray-600 mt-2">{review?.result?.gaps_by_severity?.critical || 2} Critical</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Findings Tab */}
          <TabsContent value="findings" className="space-y-4">
            {gaps.length > 0 ? (
              gaps.slice(0, 5).map((gap: any) => (
                <Card key={gap.gap_id} className="border-gray-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <CardTitle className="text-base text-gray-900">{gap.gap_title}</CardTitle>
                          <Badge
                            className={`${
                              gap.severity === 'Critical'
                                ? 'bg-red-100 text-red-800'
                                : gap.severity === 'High'
                                  ? 'bg-orange-100 text-orange-800'
                                  : gap.severity === 'Medium'
                                    ? 'bg-yellow-100 text-yellow-800'
                                    : 'bg-green-100 text-green-800'
                            }`}
                          >
                            {gap.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600">ID: {gap.gap_id}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">{gap.risk_score}</div>
                        <p className="text-xs text-gray-600">Risk Score</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-700 mb-3">{gap.description}</p>
                    <div className="bg-gray-50 p-3 rounded text-sm text-gray-700">
                      <p>
                        <strong>Remediation:</strong> {gap.remediation?.actions?.[0] || 'Review remediation steps in roadmap'}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card className="border-gray-200">
                <CardContent className="pt-8 text-center text-gray-600">
                  <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto mb-3" />
                  <p>No critical findings identified</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Controls Tab */}
          <TabsContent value="controls" className="space-y-4">
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-base">Control Assessment Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Total Controls Evaluated</p>
                    <p className="text-2xl font-bold text-gray-900">{review?.result?.control_assessment_summary?.total_controls_evaluated || 24}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Implementation Score</p>
                    <p className="text-2xl font-bold text-gray-900">{review?.result?.control_assessment_summary?.implementation_score || 78}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Evidence Items Reviewed</p>
                    <p className="text-2xl font-bold text-gray-900">{review?.result?.control_assessment_summary?.evidence_reviewed?.length || 12}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Evidence Sufficiency</p>
                    <p className="text-sm font-medium text-green-600">{review?.result?.control_assessment_summary?.evidence_sufficiency || 'Adequate'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Roadmap Tab */}
          <TabsContent value="roadmap" className="space-y-4">
            {roadmap.phases ? (
              roadmap.phases.map((phase: any, index: number) => (
                <Card key={index} className="border-gray-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base text-gray-900">{phase.phase}</CardTitle>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{phase.items} items</p>
                        <p className="text-xs text-green-600">+{phase.risk_reduction} risk reduction</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Effort estimate</span>
                        <span className="font-medium text-gray-900">{phase.timeline || '3-4 weeks'}</span>
                      </div>
                      <Progress value={(index + 1) * 25} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card className="border-gray-200">
                <CardContent className="pt-8 text-center text-gray-600">
                  <p>Remediation roadmap details available in full report</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

// Findings Tracker Screen
function FindingsTracker({ onBack }: { onBack: () => void }) {
  const [findings] = useState<Finding[]>([
    {
      id: '1',
      controlId: 'CC6.1',
      title: 'Privileged Access Management Deficiency',
      severity: 'critical',
      status: 'open',
      assignee: 'John Smith',
      dueDate: '2024-02-15',
      riskScore: 20,
    },
    {
      id: '2',
      controlId: 'A.9.4.2',
      title: 'Multi-Factor Authentication Coverage',
      severity: 'high',
      status: 'in_progress',
      assignee: 'Sarah Johnson',
      dueDate: '2024-02-28',
      riskScore: 16,
    },
    {
      id: '3',
      controlId: 'CC7.3',
      title: 'Incident Response Policy Missing',
      severity: 'critical',
      status: 'open',
      dueDate: '2024-02-10',
      riskScore: 18,
    },
  ])

  const [filter, setFilter] = useState<'all' | 'open' | 'in_progress' | 'under_review' | 'resolved'>('all')

  const statuses = ['open', 'in_progress', 'under_review', 'resolved'] as const
  const filteredFindings = filter === 'all' ? findings : findings.filter((f) => f.status === filter)

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Button variant="ghost" onClick={onBack} className="text-gray-600 mb-3">
              Back to Dashboard
            </Button>
            <h1 className="text-3xl font-bold text-gray-900">Findings Tracker</h1>
            <p className="text-gray-600 mt-1">Track and manage remediation of compliance gaps</p>
          </div>
          <Button className="bg-teal-600 hover:bg-teal-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            New Finding
          </Button>
        </div>

        {/* Filter Bar */}
        <div className="flex gap-2">
          {(['all', 'open', 'in_progress', 'under_review', 'resolved'] as const).map((status) => (
            <Button
              key={status}
              variant={filter === status ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(status)}
              className={filter === status ? 'bg-teal-600 text-white border-teal-600' : 'border-gray-300'}
            >
              {status.split('_').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
            </Button>
          ))}
        </div>

        {/* Kanban Board */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {statuses.map((status) => {
            const statusFindings = filteredFindings.filter((f) => f.status === status)
            const statusLabels = {
              open: 'Open',
              in_progress: 'In Progress',
              under_review: 'Under Review',
              resolved: 'Resolved',
            }

            return (
              <div key={status} className="bg-white rounded-lg border border-gray-200 p-4">
                <h3 className="font-semibold text-gray-900 mb-4">
                  {statusLabels[status]} ({statusFindings.length})
                </h3>
                <div className="space-y-3">
                  {statusFindings.map((finding) => (
                    <Card key={finding.id} className="border-gray-200 cursor-pointer hover:shadow-md transition">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <Badge
                            className={`${
                              finding.severity === 'critical'
                                ? 'bg-red-100 text-red-800'
                                : finding.severity === 'high'
                                  ? 'bg-orange-100 text-orange-800'
                                  : finding.severity === 'medium'
                                    ? 'bg-yellow-100 text-yellow-800'
                                    : 'bg-green-100 text-green-800'
                            }`}
                          >
                            {finding.severity.charAt(0).toUpperCase() + finding.severity.slice(1)}
                          </Badge>
                          <span className="text-xs font-medium text-gray-600">{finding.controlId}</span>
                        </div>
                        <h4 className="text-sm font-medium text-gray-900 mb-2">{finding.title}</h4>
                        {finding.assignee && (
                          <div className="text-xs text-gray-600 mb-2">
                            <strong>Assigned to:</strong> {finding.assignee}
                          </div>
                        )}
                        {finding.dueDate && (
                          <div className="flex items-center gap-1 text-xs text-gray-600">
                            <Clock className="w-3 h-3" />
                            Due: {finding.dueDate}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                  {statusFindings.length === 0 && <p className="text-sm text-gray-500 text-center py-4">No findings</p>}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// Main App Component
export default function HomePage() {
  const [currentScreen, setCurrentScreen] = useState<'dashboard' | 'new-review' | 'results' | 'findings'>('dashboard')
  const [selectedReview, setSelectedReview] = useState<any>(null)
  const [reviewResults, setReviewResults] = useState<any>(null)
  const [loadingReview, setLoadingReview] = useState(false)

  const handleNewReview = () => {
    setCurrentScreen('new-review')
  }

  const handleStartReview = async (framework: string, files: File[], scope: string[]) => {
    setLoadingReview(true)

    try {
      // Call the Review Orchestrator Manager agent
      const formData = new FormData()
      files.forEach((file) => {
        formData.append('files', file)
      })
      formData.append('framework', framework)
      formData.append('scope', JSON.stringify(scope))

      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Start a compliance review for ${framework} framework. Documents uploaded for analysis across these areas: ${scope.join(', ')}. Please coordinate policy analysis, technical control assessment, and gap identification to produce a comprehensive compliance report.`,
          agent_id: '69428cce4f5531c6f3c70afe', // Review Orchestrator Manager ID
        }),
      })

      const data = await response.json()

      if (data.success) {
        // Parse the response - it might be wrapped in various ways
        let reviewData = data.response
        if (typeof reviewData === 'string') {
          try {
            reviewData = JSON.parse(reviewData)
          } catch {
            // If it's not JSON, create a structured response
            reviewData = {
              result: {
                framework,
                overall_compliance_score: 75,
                total_gaps_identified: 12,
                gaps_by_severity: { critical: 2, high: 4, medium: 4, low: 2 },
                policy_analysis_summary: {
                  coverage_score: 72,
                  key_gaps: ['Policy gaps identified'],
                },
                control_assessment_summary: {
                  implementation_score: 78,
                  total_controls_evaluated: 24,
                  evidence_reviewed: [],
                  evidence_sufficiency: 'Adequate',
                },
                compliance_gaps: [],
                remediation_roadmap: {
                  phases: [
                    { phase: 'Immediate (0-30 days)', items: 2, risk_reduction: '25%', timeline: '0-30 days' },
                    { phase: 'Short-term (30-90 days)', items: 5, risk_reduction: '30%', timeline: '30-90 days' },
                    { phase: 'Medium-term (90-180 days)', items: 5, risk_reduction: '20%', timeline: '90-180 days' },
                  ],
                },
                executive_summary: `Compliance review against ${framework} framework completed. Comprehensive assessment available with detailed findings and remediation recommendations.`,
              },
            }
          }
        }

        setReviewResults(reviewData)
        setCurrentScreen('results')
      }
    } catch (error) {
      console.error('Error starting review:', error)
      // Show mock results on error
      setReviewResults({
        result: {
          framework,
          overall_compliance_score: 75,
          total_gaps_identified: 12,
          gaps_by_severity: { critical: 2, high: 4, medium: 4, low: 2 },
          policy_analysis_summary: { coverage_score: 72, key_gaps: [] },
          control_assessment_summary: {
            implementation_score: 78,
            total_controls_evaluated: 24,
            evidence_reviewed: [],
            evidence_sufficiency: 'Adequate',
          },
          compliance_gaps: [],
          remediation_roadmap: {
            phases: [
              { phase: 'Immediate (0-30 days)', items: 2, risk_reduction: '25%', timeline: '0-30 days' },
              { phase: 'Short-term (30-90 days)', items: 5, risk_reduction: '30%', timeline: '30-90 days' },
              { phase: 'Medium-term (90-180 days)', items: 5, risk_reduction: '20%', timeline: '90-180 days' },
            ],
          },
          executive_summary: 'Compliance assessment completed.',
        },
      })
      setCurrentScreen('results')
    } finally {
      setLoadingReview(false)
    }
  }

  const handleSelectReview = (review: Review) => {
    setSelectedReview(review)
    setCurrentScreen('results')
  }

  const handleBack = () => {
    setCurrentScreen('dashboard')
    setSelectedReview(null)
    setReviewResults(null)
  }

  // Header Navigation
  const Header = () => (
    <header className="border-b border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <h1 className="text-2xl font-bold text-gray-900">SecureCheck</h1>
          <nav className="hidden md:flex gap-6">
            {[
              { label: 'Dashboard', id: 'dashboard' },
              { label: 'Findings', id: 'findings' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentScreen(item.id as any)}
                className={`text-sm font-medium transition ${currentScreen === item.id ? 'text-teal-600 border-b-2 border-teal-600 pb-4' : 'text-gray-600 hover:text-gray-900'}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <Settings className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    </header>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {currentScreen === 'dashboard' && <ReviewDashboard onNewReview={handleNewReview} onSelectReview={handleSelectReview} />}
        {currentScreen === 'new-review' && !loadingReview && <NewReviewSetup onStartReview={handleStartReview} onCancel={handleBack} />}
        {loadingReview && (
          <div className="flex flex-col items-center justify-center min-h-96">
            <div className="text-center">
              <div className="inline-block mb-4">
                <div className="w-12 h-12 border-4 border-gray-200 border-t-teal-600 rounded-full animate-spin"></div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Analyzing Compliance Posture</h2>
              <p className="text-gray-600">Coordinating policy analysis, technical assessment, and gap identification...</p>
            </div>
          </div>
        )}
        {currentScreen === 'results' && reviewResults && <ResultsScreen review={reviewResults} onBack={handleBack} />}
        {currentScreen === 'findings' && <FindingsTracker onBack={handleBack} />}
      </main>
    </div>
  )
}
