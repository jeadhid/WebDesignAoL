"use client";

import { TemperatureChart, EmissionsChart } from "@/components/ClimateChart";
import Card from "@/components/ui/Card";
import { motion } from "framer-motion";

export default function SDG13Page() {
    const fadeInUp = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    };

    return (
        <div className="min-h-screen py-12 px-4 md:px-8 bg-soft-neutral">
            <div className="max-w-4xl mx-auto space-y-16">

                {/* Header Section */}
                <motion.div
                    className="text-center space-y-4"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-forest-green">Mengenal SDG 13</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Mengambil tindakan cepat untuk memerangi perubahan iklim dan dampaknya.
                    </p>
                </motion.div>

                {/* What is SDG 13 */}
                <motion.section {...fadeInUp}>
                    <Card className="bg-white/80 backdrop-blur-sm border-l-4 border-forest-green">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Apa itu SDG 13?</h2>
                        <p className="text-gray-700 leading-relaxed">
                            Sustainable Development Goal 13 (SDG 13) adalah salah satu dari 17 Tujuan Pembangunan Berkelanjutan yang ditetapkan oleh PBB pada tahun 2015.
                            Tujuannya adalah untuk memobilisasi aksi iklim global, mengurangi emisi gas rumah kaca, dan membangun ketahanan terhadap dampak perubahan iklim.
                        </p>
                    </Card>
                </motion.section>

                {/* Charts Section */}
                <motion.section {...fadeInUp} className="grid md:grid-cols-2 gap-8">
                    <Card>
                        <TemperatureChart />
                        <p className="text-xs text-gray-500 mt-4 text-center">Data: NASA GISS Surface Temperature Analysis</p>
                    </Card>
                    <Card>
                        <EmissionsChart />
                        <p className="text-xs text-gray-500 mt-4 text-center">Data: Global Carbon Project</p>
                    </Card>
                </motion.section>

                {/* Impact on Indonesia */}
                <motion.section {...fadeInUp}>
                    <h2 className="text-3xl font-bold text-forest-green mb-8 text-center">Dampak di Indonesia</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { title: "Kenaikan Muka Air Laut", desc: "Mengancam wilayah pesisir dan pulau-pulau kecil, termasuk Jakarta dan Semarang.", icon: "🌊" },
                            { title: "Cuaca Ekstrem", desc: "Peningkatan frekuensi banjir, kekeringan panjang, dan badai tropis.", icon: "⛈️" },
                            { title: "Ketahanan Pangan", desc: "Perubahan pola hujan mengganggu panen dan mengancam pasokan pangan nasional.", icon: "🌾" },
                        ].map((item, idx) => (
                            <Card key={idx} hoverEffect className="text-center">
                                <div className="text-4xl mb-4">{item.icon}</div>
                                <h3 className="font-bold text-lg mb-2 text-gray-800">{item.title}</h3>
                                <p className="text-sm text-gray-600">{item.desc}</p>
                            </Card>
                        ))}
                    </div>
                </motion.section>

                {/* Global Efforts */}
                <motion.section {...fadeInUp} className="bg-white rounded-3xl p-8 shadow-sm">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Upaya Global</h2>
                    <ul className="space-y-4">
                        <li className="flex gap-4 items-start">
                            <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-sm font-bold mt-1">2015</span>
                            <div>
                                <h4 className="font-bold text-gray-800">Perjanjian Paris (Paris Agreement)</h4>
                                <p className="text-gray-600 text-sm">Kesepakatan global untuk membatasi kenaikan suhu bumi di bawah 2°C, idealnya 1.5°C.</p>
                            </div>
                        </li>
                        <li className="flex gap-4 items-start">
                            <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-sm font-bold mt-1">Now</span>
                            <div>
                                <h4 className="font-bold text-gray-800">Transisi Energi Terbarukan</h4>
                                <p className="text-gray-600 text-sm">Peralihan masif dari bahan bakar fosil ke energi surya, angin, dan air di seluruh dunia.</p>
                            </div>
                        </li>
                    </ul>
                </motion.section>

                {/* What You Can Do */}
                <motion.section {...fadeInUp} className="text-center space-y-6">
                    <h2 className="text-3xl font-bold text-forest-green">Apa yang Bisa Kamu Lakukan?</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {["Hemat Listrik", "Kurangi Plastik", "Tanam Pohon", "Naik Transportasi Umum"].map((action, idx) => (
                            <div key={idx} className="bg-green-50 p-4 rounded-xl text-forest-green font-medium border border-green-100">
                                {action}
                            </div>
                        ))}
                    </div>
                </motion.section>

            </div>
        </div>
    );
}
