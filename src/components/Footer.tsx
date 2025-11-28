import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-forest-green text-white py-8 mt-auto">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-center md:text-left">
                        <h3 className="font-bold text-lg mb-2">Selamatkan Bumi Sekarang</h3>
                        <p className="text-green-100 text-sm max-w-xs">
                            Platform interaktif untuk mendukung SDG 13: Penanganan Perubahan Iklim melalui aksi nyata sehari-hari.
                        </p>
                    </div>

                    <div className="flex gap-6 text-sm text-green-100">
                        <Link href="/sdg13" className="hover:text-white transition-colors">Tentang SDG 13</Link>
                        <Link href="/leaderboard" className="hover:text-white transition-colors">Leaderboard</Link>
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                    </div>
                </div>

                <div className="mt-8 pt-4 border-t border-green-800 text-center text-xs text-green-300">
                    © {new Date().getFullYear()} Selamatkan Bumi Sekarang. Built for SDG 13 Awareness.
                </div>
            </div>
        </footer>
    );
}
