"use client";

import EarthAnimation from "@/components/EarthAnimation";
import Button from "@/components/ui/Button";
import { useAuth } from "@/components/AuthProvider";
import { useRealtimeParticipants } from "@/hooks/useRealtimeParticipants";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function Home() {
  const { user, signInWithGoogle } = useAuth();
  const { count, loading } = useRealtimeParticipants();
  const router = useRouter();

  const handleCTAClick = async () => {
    if (user) {
      router.push("/your-actions");
    } else {
      await signInWithGoogle();
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden relative">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-soft-neutral via-green-50 to-red-50/30 pointer-events-none -z-10" />

      <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl w-full">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left space-y-6"
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-red-100 text-red-600 font-bold text-sm mb-2 animate-pulse">
            🚨 Darurat Iklim Sedang Terjadi
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-forest-green leading-tight">
            Selamatkan Bumi <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-forest-green to-light-green">
              Sekarang Juga
            </span>
          </h1>

          <p className="text-lg text-gray-600 max-w-lg mx-auto md:mx-0">
            Bergabunglah dengan gerakan global untuk SDG 13. Setiap tindakan kecilmu memberikan dampak besar bagi masa depan planet kita.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start pt-4">
            <Button
              size="lg"
              onClick={handleCTAClick}
              className="w-full sm:w-auto shadow-green-200 shadow-xl"
            >
              {user ? "Lanjut Aksi 🌱" : "Ikut Aksi Sekarang 🌱"}
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => router.push("/sdg13")}
              className="w-full sm:w-auto"
            >
              Pelajari SDG 13
            </Button>
          </div>

          <div className="pt-8">
            <p className="text-sm text-gray-500 mb-2 font-medium">Pahlawan Bumi Saat Ini:</p>
            <div className="flex items-end gap-2 justify-center md:justify-start">
              <span className="text-4xl font-bold text-ocean-blue">
                {loading ? "..." : count.toLocaleString()}
              </span>
              <span className="text-gray-400 mb-1">orang telah bergabung</span>
            </div>
          </div>
        </motion.div>

        {/* Right Content (Earth) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center items-center"
        >
          <EarthAnimation />
        </motion.div>
      </div>
    </div>
  );
}
