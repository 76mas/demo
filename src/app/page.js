"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sofa,
  UtensilsCrossed,
  Bed,
  Armchair,
  X,
  Sparkles,
} from "lucide-react";
import ARViewer from "@/components/ARViewer";

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: "أريكة فاخرة",
      nameEn: "Luxury Sofa",
      icon: Sofa,
      price: "15,000,000 د.ع",
      description: "أريكة مصنوعة من الجلد الإيطالي الفاخر",
    },
    {
      id: 2,
      name: "طاولة طعام",
      nameEn: "Dining Table",
      icon: UtensilsCrossed,
      price: "12,000,000 د.ع",
      description: "طاولة طعام من خشب البلوط الطبيعي",
    },
    {
      id: 3,
      name: "سرير ملكي",
      nameEn: "Royal Bed",
      icon: Bed,
      price: "20,000,000 د.ع",
      description: "سرير بتصميم ملكي فاخر",
    },
    {
      id: 4,
      name: "كرسي مكتب",
      nameEn: "Office Chair",
      icon: Armchair,
      price: "8,000,000 د.ع",
      description: "كرسي مكتب بتصميم عصري ومريح",
    },
  ];

  return (
    <>
      <div
        className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800"
        dir="rtl"
      >
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-amber-500/10 to-transparent rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                scale: [1.2, 1, 1.2],
                rotate: [90, 0, 90],
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tl from-slate-500/10 to-transparent rounded-full blur-3xl"
            />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 text-center px-4 md:px-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-6 py-2 mb-8"
              >
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span className="text-amber-400 font-medium">
                  تجربة تسوق فريدة
                </span>
              </motion.div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent">
                  سما هاوس
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-xl md:text-2xl lg:text-3xl text-slate-300 mb-4 font-light"
              >
                الفخامة تلتقي بالابتكار
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-base md:text-lg text-slate-400 mb-12 max-w-2xl mx-auto"
              >
                اكتشف مجموعتنا الحصرية من الأثاث الفاخر مع تقنية الواقع المعزز
              </motion.p>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 60px rgba(251, 191, 36, 0.3)",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  document
                    .getElementById("products")
                    .scrollIntoView({ behavior: "smooth" });
                }}
                className="group relative px-8 md:px-12 py-4 md:py-5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 font-bold text-lg md:text-xl rounded-full overflow-hidden shadow-2xl"
              >
                <span className="relative z-10">استكشف المجموعة</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-500"
                  initial={{ x: "100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </motion.div>

            {/* Scroll Indicator */}
            {/* <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-6 h-10 border-2 border-amber-400/50 rounded-full flex items-start justify-center p-2"
              >
                <motion.div
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-1.5 h-1.5 bg-amber-400 rounded-full"
                />
              </motion.div>
            </motion.div> */}
          </div>
        </section>

        {/* Featured Products Section */}
        <section id="products" className="relative py-20 md:py-32 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16 md:mb-24"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-slate-200 to-slate-400 bg-clip-text text-transparent">
                  مجموعتنا المميزة
                </span>
              </h2>
              <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
                اختر من بين أفضل قطع الأثاث الفاخر واستمتع بتجربة الواقع المعزز
              </p>
            </motion.div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group relative"
                >
                  <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 md:p-8 overflow-hidden transition-all duration-500 hover:border-amber-500/50 hover:shadow-2xl hover:shadow-amber-500/10">
                    {/* Animated Background Gradient */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-amber-500/0 to-amber-500/0 group-hover:from-amber-500/5 group-hover:to-transparent transition-all duration-500"
                      initial={false}
                    />

                    {/* Content */}
                    <div className="relative z-10">
                      {/* Icon */}
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                        className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-amber-500/20 to-amber-600/20 rounded-2xl flex items-center justify-center mb-6 group-hover:from-amber-500/30 group-hover:to-amber-600/30 transition-all duration-500"
                      >
                        <product.icon className="w-8 h-8 md:w-10 md:h-10 text-amber-400" />
                      </motion.div>

                      {/* Product Info */}
                      <h3 className="text-2xl md:text-3xl font-bold text-slate-100 mb-2">
                        {product.name}
                      </h3>
                      <p className="text-slate-400 text-sm md:text-base mb-4">
                        {product.description}
                      </p>
                      <p className="text-amber-400 text-xl md:text-2xl font-bold mb-6">
                        {product.price}
                      </p>

                      {/* AR Button */}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedProduct(product)}
                        className="w-full py-3 md:py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-900 font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-amber-500/50 flex items-center justify-center gap-2"
                      >
                        <span>عرض في 3D والواقع المعزز</span>
                        <Sparkles className="w-5 h-5" />
                      </motion.button>
                    </div>

                    {/* Decorative Corner Element */}
                    <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-amber-500/10 to-transparent rounded-br-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-1/4 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-slate-500/5 rounded-full blur-3xl" />
        </section>

        {/* Footer */}
        <footer className="relative border-t border-slate-800 py-12 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent mb-4">
                سما هاوس
              </h3>
              <p className="text-slate-400 mb-6">
                حيث تلتقي الفخامة بالتكنولوجيا
              </p>
              <p className="text-slate-500 text-sm">
                © 2026 سما هاوس. جميع الحقوق محفوظة.
              </p>
            </motion.div>
          </div>
        </footer>
      </div>

      {/* AR Viewer Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
          >
            {/* Close Button */}
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 left-4 z-[60] bg-red-500/90 hover:bg-red-600 text-white p-3 rounded-full shadow-2xl transition-all duration-300"
            >
              <X className="w-6 h-6" />
            </motion.button>

            {/* AR Viewer Component */}
            <ARViewer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
