import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, FileText, Users, Award } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Shield className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">ETPID</h1>
            </div>
            <nav className="flex space-x-4">
              <Link href="/login">
                <Button variant="ghost">Masuk</Button>
              </Link>
              <Link href="/register">
                <Button>Daftar</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-6">
            Sistem Pelaporan Pelanggaran Hukum
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            ETPID membantu masyarakat melaporkan pelanggaran hukum dengan mudah dan aman. 
            Dapatkan poin untuk setiap laporan valid yang Anda berikan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="w-full sm:w-auto">
                Mulai Melapor
              </Button>
            </Link>
            <Link href="/admin">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Area Admin
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card>
            <CardHeader>
              <FileText className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>Laporan Mudah</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Isi formulir laporan dengan mudah dan lengkap. Lampirkan bukti jika diperlukan.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="h-8 w-8 text-green-600 mb-2" />
              <CardTitle>Aman & Terpercaya</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Identitas pelapor dilindungi. Laporan akan ditangani oleh tim profesional.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Award className="h-8 w-8 text-yellow-600 mb-2" />
              <CardTitle>Dapatkan Poin</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Dapatkan 100 poin untuk registrasi dan 100 poin untuk setiap laporan valid.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Users className="h-8 w-8 text-purple-600 mb-2" />
              <CardTitle>Komunitas Peduli</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Bergabung dengan komunitas yang peduli dengan keamanan dan ketertiban.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* How it works */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h3 className="text-2xl font-bold text-center mb-8">Cara Kerja ETPID</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h4 className="font-semibold mb-2">Daftar Akun</h4>
              <p className="text-gray-600">Buat akun dengan email dan password. Dapatkan 100 poin bonus!</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h4 className="font-semibold mb-2">Laporkan Pelanggaran</h4>
              <p className="text-gray-600">Isi formulir laporan dengan detail yang lengkap dan jelas.</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-yellow-600">3</span>
              </div>
              <h4 className="font-semibold mb-2">Dapatkan Reward</h4>
              <p className="text-gray-600">Tukar poin Anda dengan pulsa. 1000 poin = 5000 pulsa!</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 ETPID. Sistem Pelaporan Pelanggaran Hukum.</p>
        </div>
      </footer>
    </div>
  );
}