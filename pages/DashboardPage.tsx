import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { userAPI } from '../services/api'
import { Button } from '../components/ui/Button'
import { 
  FileText, 
  Calculator, 
  Upload, 
  CreditCard, 
  TrendingUp,
  Users,
  Clock,
  CheckCircle
} from 'lucide-react'

export const DashboardPage: React.FC = () => {
  const { user } = useAuth()
  const [stats, setStats] = React.useState({
    totalDocuments: 0,
    totalITRFilings: 0,
    totalGSTFilings: 0,
    totalTransactions: 0
  })
  const [recentFilings, setRecentFilings] = React.useState([])
  const [isLoading, setIsLoading] = React.useState(true)

  React.useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await userAPI.getDashboard()
        if (response.data.success) {
          const dashboardData = response.data.data
          setStats(dashboardData.stats || {
            totalDocuments: 0,
            totalITRFilings: 0,
            totalGSTFilings: 0,
            totalTransactions: 0
          })
          setRecentFilings(dashboardData.recentFilings || [])
        }
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-900"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600 mt-2">
            Here's an overview of your tax filing activities
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Documents</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalDocuments}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="w-6 h-6 text-blue-900" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">ITR Filings</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalITRFilings}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <Calculator className="w-6 h-6 text-green-900" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">GST Filings</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalGSTFilings}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <TrendingUp className="w-6 h-6 text-purple-900" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Transactions</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalTransactions}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <CreditCard className="w-6 h-6 text-yellow-900" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="flex items-center justify-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>File ITR</span>
            </Button>
            <Button variant="outline" className="flex items-center justify-center space-x-2">
              <TrendingUp className="w-5 h-5" />
              <span>File GST</span>
            </Button>
            <Button variant="outline" className="flex items-center justify-center space-x-2">
              <Upload className="w-5 h-5" />
              <span>Upload Documents</span>
            </Button>
          </div>
        </div>

        {/* Recent Filings */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Filings</h2>
          {recentFilings.length > 0 ? (
            <div className="space-y-4">
              {recentFilings.map((filing: any) => (
                <div key={filing._id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-blue-100 rounded-full">
                      <FileText className="w-5 h-5 text-blue-900" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        ITR-{filing.itrType} for FY {filing.financialYear}
                      </p>
                      <p className="text-sm text-gray-600">
                        Status: <span className={`font-medium ${
                          filing.status === 'COMPLETED' ? 'text-green-600' :
                          filing.status === 'PROCESSING' ? 'text-yellow-600' :
                          'text-gray-600'
                        }`}>{filing.status}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {filing.assignedCAId && (
                      <div className="flex items-center space-x-1 text-sm text-gray-600">
                        <Users className="w-4 h-4" />
                        <span>{filing.assignedCAId.name}</span>
                      </div>
                    )}
                    <Button size="sm" variant="outline">View Details</Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No filings yet</p>
              <Button className="mt-4">Start Your First Filing</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
