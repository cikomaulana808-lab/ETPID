'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText, 
  Plus, 
  User, 
  Gift, 
  LogOut, 
  Shield, 
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';

interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  points: number;
}

interface Report {
  id: string;
  title: string;
  description: string;
  location?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
    fetchReports();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/me');
      if (response.ok) {
        const userData = await response.json();
        setUser(userData.user);
      } else {
        router.push('/login');
      }
    } catch (error) {
      router.push('/login');
    }
  };

  const fetchReports = async () => {
    try {
      const response = await fetch('/api/reports/my-reports');
      if (response.ok) {
        const data = await response.json();
        setReports(data.reports);
      }
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'REJECTED':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Clock className="h-4 w-4 text-yellow-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return <Badge className="bg-green-100 text-green-800">Disetujui</Badge>;
      case 'REJECTED':
        return <Badge className="bg-red-100 text-red-800">Ditolak</Badge>;
      default:
        return <Badge className="bg-yellow-100 text-yellow-800">Menunggu</Badge>;
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Shield className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">ETPID</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Poin:</span>
                <Badge className="bg-yellow-100 text-yellow-800">
                  {user.points}
                </Badge>
              </div>
              <Link href="/redeem">
                <Button size="sm" variant="outline">
                  <Gift className="h-4 w-4 mr-2" />
                  Redeem
                </Button>
              </Link>
              <Link href="/profile">
                <Button size="sm" variant="outline">
                  <User className="h-4 w-4 mr-2" />
                  Profil
                </Button>
              </Link>
              <span className="text-sm text-gray-600">Welcome, {user.name}</span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Keluar
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Quick Actions Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-3">
            <Link href="/report">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Buat Laporan Baru
              </Button>
            </Link>
            <Link href="/redeem">
              <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                <Gift className="h-4 w-4 mr-2" />
                Redeem Poin (1000 = 5000)
              </Button>
            </Link>
            <Link href="/profile">
              <Button variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50">
                <User className="h-4 w-4 mr-2" />
                Edit Profil
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Menu
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/dashboard">
                  <Button variant="ghost" className="w-full justify-start">
                    <FileText className="h-4 w-4 mr-2" />
                    Dashboard
                  </Button>
                </Link>
                <Link href="/report">
                  <Button className="w-full justify-start">
                    <Plus className="h-4 w-4 mr-2" />
                    Buat Laporan
                  </Button>
                </Link>
                <Link href="/redeem">
                  <Button variant="ghost" className="w-full justify-start">
                    <Gift className="h-4 w-4 mr-2" />
                    Redeem Poin
                  </Button>
                </Link>
                <Link href="/profile">
                  <Button variant="ghost" className="w-full justify-start">
                    <User className="h-4 w-4 mr-2" />
                    Profil
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="overview">Ringkasan</TabsTrigger>
                <TabsTrigger value="reports">Laporan Saya</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Poin</CardTitle>
                      <Gift className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{user.points}</div>
                      <p className="text-xs text-muted-foreground">
                        +100 bonus registrasi
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Laporan</CardTitle>
                      <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{reports.length}</div>
                      <p className="text-xs text-muted-foreground">
                        {reports.filter(r => r.status === 'APPROVED').length} disetujui
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Laporan Diproses</CardTitle>
                      <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {reports.filter(r => r.status === 'PENDING').length}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Menunggu review
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                    <CardDescription>
                      Aksi cepat yang dapat Anda lakukan
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Link href="/report">
                      <Button className="w-full">
                        <Plus className="h-4 w-4 mr-2" />
                        Buat Laporan Baru
                      </Button>
                    </Link>
                    <Link href="/redeem">
                      <Button variant="outline" className="w-full">
                        <Gift className="h-4 w-4 mr-2" />
                        Redeem Poin
                      </Button>
                    </Link>
                    <Link href="/profile">
                      <Button variant="outline" className="w-full">
                        <User className="h-4 w-4 mr-2" />
                        Lihat Profil
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reports" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Laporan Saya</CardTitle>
                    <CardDescription>
                      Daftar laporan yang telah Anda buat
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {isLoading ? (
                      <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <p>Loading...</p>
                      </div>
                    ) : reports.length === 0 ? (
                      <div className="text-center py-8">
                        <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 mb-4">Belum ada laporan</p>
                        <Link href="/report">
                          <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            Buat Laporan Pertama
                          </Button>
                        </Link>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {reports.map((report) => (
                          <Card key={report.id} className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h3 className="font-semibold">{report.title}</h3>
                                <p className="text-sm text-gray-600 mt-1">{report.description}</p>
                                {report.location && (
                                  <p className="text-sm text-gray-500 mt-1">
                                    📍 {report.location}
                                  </p>
                                )}
                                <p className="text-xs text-gray-400 mt-2">
                                  {new Date(report.createdAt).toLocaleDateString('id-ID')}
                                </p>
                              </div>
                              <div className="flex items-center space-x-2">
                                {getStatusIcon(report.status)}
                                {getStatusBadge(report.status)}
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Additional Actions Section */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Aksi Lainnya</CardTitle>
              <CardDescription>
                Fitur-fitur lain yang dapat Anda gunakan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/redeem">
                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-green-200">
                    <div className="flex items-center space-x-4">
                      <div className="bg-green-100 p-3 rounded-full">
                        <Gift className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Redeem Poin</h3>
                        <p className="text-gray-600">Tukar 1000 poin dengan 5000 pulsa</p>
                        <p className="text-sm text-green-600 mt-1">
                          Poin tersedia: {user.points}
                        </p>
                      </div>
                    </div>
                  </Card>
                </Link>
                
                <Link href="/profile">
                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-purple-200">
                    <div className="flex items-center space-x-4">
                      <div className="bg-purple-100 p-3 rounded-full">
                        <User className="h-6 w-6 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Kelola Profil</h3>
                        <p className="text-gray-600">Update informasi pribadi Anda</p>
                        <p className="text-sm text-purple-600 mt-1">
                          Terakhir update: {new Date(user.updatedAt).toLocaleDateString('id-ID')}
                        </p>
                      </div>
                    </div>
                  </Card>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}