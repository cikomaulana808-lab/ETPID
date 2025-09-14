'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  ArrowLeft, 
  Gift, 
  FileText,
  Smartphone, 
  CheckCircle,
  AlertCircle,
  Clock,
  TrendingUp
} from 'lucide-react';

interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  points: number;
}

interface Redemption {
  id: string;
  points: number;
  amount: number;
  status: 'PENDING' | 'COMPLETED' | 'CANCELLED';
  phone: string;
  createdAt: string;
}

export default function RedeemPage() {
  const [user, setUser] = useState<User | null>(null);
  const [redemptions, setRedemptions] = useState<Redemption[]>([]);
  const [formData, setFormData] = useState({
    phone: '',
    points: 1000
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
    fetchRedemptions();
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

  const fetchRedemptions = async () => {
    try {
      const response = await fetch('/api/redeem/my-redemptions');
      if (response.ok) {
        const data = await response.json();
        setRedemptions(data.redemptions);
      }
    } catch (error) {
      console.error('Error fetching redemptions:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    if (!user) {
      setError('User not found');
      setIsLoading(false);
      return;
    }

    if (formData.points > user.points) {
      setError('Poin tidak mencukupi');
      setIsLoading(false);
      return;
    }

    if (!formData.phone.trim()) {
      setError('Nomor telepon harus diisi');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/redeem/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Redeem berhasil! Pulsa akan diproses dalam 1x24 jam.');
        setFormData({
          phone: '',
          points: 1000
        });
        
        // Refresh user data and redemptions
        checkAuth();
        fetchRedemptions();
      } else {
        setError(data.error || 'Gagal melakukan redeem');
      }
    } catch (error) {
      setError('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return <Badge className="bg-green-100 text-green-800">Selesai</Badge>;
      case 'CANCELLED':
        return <Badge className="bg-red-100 text-red-800">Dibatalkan</Badge>;
      default:
        return <Badge className="bg-yellow-100 text-yellow-800">Diproses</Badge>;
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
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Kembali
                </Button>
              </Link>
              <div className="flex items-center ml-4">
                <Gift className="h-8 w-8 text-blue-600 mr-3" />
                <h1 className="text-2xl font-bold text-gray-900">Redeem Poin</h1>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Link href="/report">
                <Button size="sm" variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Lapor
                </Button>
              </Link>
              <Link href="/profile">
                <Button size="sm" variant="outline">
                  <User className="h-4 w-4 mr-2" />
                  Profil
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Redeem Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Redeem Poin</CardTitle>
                <CardDescription>
                  Tukar poin Anda dengan pulsa. 1000 poin = 5000 pulsa.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {success && (
                  <Alert className="mb-6 border-green-200 bg-green-50">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      {success}
                    </AlertDescription>
                  </Alert>
                )}

                {error && (
                  <Alert className="mb-6 border-red-200 bg-red-50">
                    <AlertCircle className="h-4 w-4 text-red-600" />
                    <AlertDescription className="text-red-800">
                      {error}
                    </AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-sm font-medium text-blue-800">Poin Tersedia</p>
                        <p className="text-2xl font-bold text-blue-900">{user.points}</p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-blue-600" />
                    </div>
                    <p className="text-sm text-blue-700">
                      Anda bisa menukar poin dengan kelipatan 1000 (1000, 2000, 3000, dst)<br/>
                      <strong>1000 poin = 5000 pulsa</strong>
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="points">Jumlah Poin</Label>
                    <Input
                      id="points"
                      name="points"
                      type="number"
                      min="1000"
                      step="1000"
                      max={user.points}
                      placeholder="1000"
                      value={formData.points}
                      onChange={handleChange}
                      required
                    />
                    <p className="text-sm text-gray-600">
                      Minimum 1000 poin, maksimal {user.points} poin
                    </p>
                    <p className="text-sm text-blue-600 font-medium">
                      Anda akan mendapatkan {formData.points * 5} pulsa
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Nomor Telepon *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="08123456789"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                    <p className="text-sm text-gray-600">
                      Nomor telepon yang akan menerima pulsa
                    </p>
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div className="text-sm text-yellow-800">
                        <p className="font-semibold mb-1">Informasi Penting:</p>
                        <ul className="list-disc list-inside space-y-1">
                          <li><strong>1.000 poin = 5.000 pulsa</strong></li>
                          <li>Pulsa akan diproses dalam 1x24 jam</li>
                          <li>Pastikan nomor telepon aktif</li>
                          <li>Redeem yang sudah diproses tidak dapat dibatalkan</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={isLoading || user.points < 1000}
                  >
                    {isLoading ? 'Memproses...' : 'Redeem Sekarang'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - History */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  Riwayat Redeem
                </CardTitle>
                <CardDescription>
                  Riwayat redeem poin Anda
                </CardDescription>
              </CardHeader>
              <CardContent>
                {redemptions.length === 0 ? (
                  <div className="text-center py-8">
                    <Gift className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Belum ada redeem</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {redemptions.map((redemption) => (
                      <Card key={redemption.id} className="p-3">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Smartphone className="h-4 w-4 text-blue-600" />
                              <span className="font-medium">{redemption.amount} pulsa</span>
                            </div>
                            {getStatusBadge(redemption.status)}
                          </div>
                          <div className="text-sm text-gray-600">
                            <p>{redemption.points} poin</p>
                            <p>{redemption.phone}</p>
                            <p className="text-xs text-gray-500">
                              {new Date(redemption.createdAt).toLocaleDateString('id-ID')}
                            </p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}