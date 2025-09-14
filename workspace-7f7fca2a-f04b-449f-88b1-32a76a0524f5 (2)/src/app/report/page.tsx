'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  ArrowLeft, 
  FileText, 
  MapPin, 
  Upload, 
  AlertCircle,
  CheckCircle
} from 'lucide-react';

export default function ReportPage() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    evidence: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/me');
      if (!response.ok) {
        router.push('/login');
      }
    } catch (error) {
      router.push('/login');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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

    if (!formData.title.trim() || !formData.description.trim()) {
      setError('Judul dan deskripsi laporan harus diisi');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/reports/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Laporan berhasil dibuat! Anda akan mendapatkan 100 poin jika laporan disetujui.');
        setFormData({
          title: '',
          description: '',
          location: '',
          evidence: ''
        });
        
        // Redirect to dashboard after 2 seconds
        setTimeout(() => {
          router.push('/dashboard');
        }, 2000);
      } else {
        setError(data.error || 'Gagal membuat laporan');
      }
    } catch (error) {
      setError('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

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
                <FileText className="h-8 w-8 text-blue-600 mr-3" />
                <h1 className="text-2xl font-bold text-gray-900">Buat Laporan</h1>
              </div>
            </div>
            <div className="flex items-center space-x-2">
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
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Laporan Pelanggaran Hukum</CardTitle>
            <CardDescription>
              Isi formulir berikut untuk melaporkan pelanggaran hukum yang Anda temui.
              Pastikan informasi yang Anda berikan akurat dan lengkap.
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
              <div className="space-y-2">
                <Label htmlFor="title">Judul Laporan *</Label>
                <Input
                  id="title"
                  name="title"
                  type="text"
                  placeholder="Contoh: Pembuangan Sampah Sembarangan"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Deskripsi Laporan *</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Jelaskan secara detail tentang pelanggaran yang terjadi, waktu kejadian, dan informasi relevan lainnya..."
                  value={formData.description}
                  onChange={handleChange}
                  rows={5}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Lokasi Kejadian</Label>
                <Input
                  id="location"
                  name="location"
                  type="text"
                  placeholder="Contoh: Jl. Sudirman No. 123, Jakarta"
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="evidence">Bukti Pendukung</Label>
                <Textarea
                  id="evidence"
                  name="evidence"
                  placeholder="Link foto, video, atau dokumen pendukung (jika ada)..."
                  value={formData.evidence}
                  onChange={handleChange}
                  rows={3}
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    <p className="font-semibold mb-1">Informasi Penting:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Laporan yang valid akan mendapatkan 100 poin</li>
                      <li>Pastikan informasi yang Anda berikan akurat</li>
                      <li>Identitas pelapor akan dilindungi</li>
                      <li>Laporan palsu akan ditindak tegas</li>
                    </ul>
                  </div>
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Memproses...' : 'Kirim Laporan'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}