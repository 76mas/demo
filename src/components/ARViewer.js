"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Settings, X } from "lucide-react";
import { RightOutlined } from "@ant-design/icons";

const ARViewer = () => {
  const [isModelViewerLoaded, setIsModelViewerLoaded] = useState(false);
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [arSupported, setArSupported] = useState(false);
  const [isARActive, setIsARActive] = useState(false);
  const modelViewerRef = useRef(null);

  // Check if model-viewer is loaded
  useEffect(() => {
    const checkModelViewer = () => {
      if (typeof window !== "undefined" && customElements.get("model-viewer")) {
        setIsModelViewerLoaded(true);
      } else {
        // Retry after a short delay
        setTimeout(checkModelViewer, 100);
      }
    };
    checkModelViewer();
  }, []);

  // Prevent body scroll
  useEffect(() => {
    // Disable body scroll
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    // Re-enable on cleanup
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    // Check AR support after model-viewer loads
    if (isModelViewerLoaded && modelViewerRef.current) {
      const checkARSupport = async () => {
        try {
          const supported = await modelViewerRef.current.canActivateAR;
          setArSupported(supported);
        } catch (error) {
          console.error("Error checking AR support:", error);
          setArSupported(false);
        }
      };
      checkARSupport();
    }
  }, [isModelViewerLoaded]);

  const handleARButtonClick = () => {
    if (modelViewerRef.current) {
      modelViewerRef.current.activateAR();
    }
  };

  const resetView = () => {
    if (modelViewerRef.current) {
      modelViewerRef.current.resetTurntableRotation();
      modelViewerRef.current.cameraOrbit = "0deg 75deg 105%";
      modelViewerRef.current.fieldOfView = "45deg";
    }
  };

  return (
    <>
      <div className="w-full h-screen overflow-hidden fixed inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        {/* Header */}
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="fixed z-20 top-0 left-0 right-0 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm"
        >
          <div className="container mx-auto px-3 py-3 md:px-4 md:py-4 relative">
            {/* Back Button - Right side for RTL */}
            <button
              onClick={() => window.history.back()}
              className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 text-white hover:text-blue-400 transition-colors duration-300 bg-white/10 hover:bg-white/20 backdrop-blur-sm px-2 py-2 rounded-lg"
            >
              <span className="text-sm md:text-base font-medium">رجوع</span>
              <RightOutlined className="w-4 h-4 md:w-5 md:h-5" />
            </button>

            {/* Title - Centered */}
            <div className="text-center">
              <h1 className="text-xl md:text-2xl lg:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
                عارض الواقع المعزز
              </h1>
              <p className="text-gray-300 text-xs md:text-sm mt-1">
                ضع النموذج ثلاثي الأبعاد على الطاولة باستخدام الكاميرا
              </p>
            </div>
          </div>
        </motion.div>

        {/* Model Viewer Container */}
        <div className="absolute inset-0 flex items-center justify-center">
          {isModelViewerLoaded ? (
            <model-viewer
              ref={modelViewerRef}
              src="/image/3d.glb"
              alt="3D Food Model"
              ar
              ar-modes="webxr scene-viewer quick-look"
              ar-scale="auto"
              camera-controls
              touch-action="pan-y"
              auto-rotate={false}
              rotation-per-second="30deg"
              shadow-intensity="1"
              shadow-softness="0.8"
              exposure="1"
              environment-image="neutral"
              camera-orbit="0deg 75deg 105%"
              min-camera-orbit="auto auto 50%"
              max-camera-orbit="auto auto 200%"
              field-of-view="45deg"
              interpolation-decay="200"
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "transparent",
              }}
              onLoad={() => {
                console.log("Model loaded successfully");
                setIsModelLoaded(true);
              }}
              onError={(e) => console.error("Model loading error:", e)}
            >
              {/* AR Button Slot */}
              <button
                slot="ar-button"
                onClick={handleARButtonClick}
                className="hidden"
                aria-label="View in AR"
              />

              {/* Hotspot for interaction hints */}
              <button
                className="hotspot"
                slot="hotspot-1"
                data-position="0 0.5 0"
                data-normal="0 1 0"
                style={{ display: "none" }}
              />
            </model-viewer>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500 mx-auto mb-4"></div>
                <p className="text-white text-lg font-bold">جاري التحميل...</p>
              </div>
            </div>
          )}
        </div>

        {/* AR Button - Main CTA */}
        {isModelViewerLoaded && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="fixed bottom-24 md:bottom-8 left-1/2 transform -translate-x-1/2 z-30 px-4 w-full max-w-md"
          >
            <button
              onClick={handleARButtonClick}
              disabled={!arSupported}
              className={`w-full px-4 md:px-8 py-3 md:py-4 rounded-full font-bold text-sm md:text-lg shadow-2xl transition-all duration-300 ${
                arSupported
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white hover:scale-105"
                  : "bg-gray-600 text-gray-400 cursor-not-allowed"
              }`}
            >
              {arSupported ? "📱 عرض في الواقع المعزز" : "⚠️ AR غير مدعوم"}
            </button>
          </motion.div>
        )}

        {/* Toggle Controls Button */}
        <motion.button
          initial={{ x: 400 }}
          animate={{ x: 0 }}
          transition={{ delay: 0.3 }}
          onClick={() => setShowControls(!showControls)}
          className="absolute top-20 md:top-24 right-2 md:right-4 z-10 bg-black/70 backdrop-blur-lg text-white p-2 md:p-3 rounded-full shadow-lg hover:bg-black/90 transition-all text-sm md:text-base"
        >
          {showControls ? <X /> : <Settings />}
        </motion.button>

        {/* Control Panel */}
        <AnimatePresence>
          {showControls && (
            <motion.div
              initial={{ x: 400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 400, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute top-32 md:top-40 right-2 md:right-4 bg-black/80 backdrop-blur-lg rounded-xl md:rounded-2xl p-3 md:p-5 shadow-2xl border border-white/20 max-w-[280px] md:max-w-xs z-20 max-h-[calc(100vh-200px)] overflow-y-auto"
            >
              <h2 className="text-base md:text-lg font-bold text-white mb-3 md:mb-4 text-right">
                التحكم في النموذج
              </h2>

              {/* Info Section */}
              <div className="mb-3 md:mb-5 p-3 md:p-4 bg-blue-500/20 rounded-lg border border-blue-500/30">
                <h3 className="text-white text-xs md:text-sm font-medium mb-1.5 md:mb-2 text-right">
                  ℹ️ كيفية الاستخدام
                </h3>
                <ul className="space-y-0.5 md:space-y-1 text-gray-300 text-[10px] md:text-xs text-right">
                  <li>• اسحب بإصبع واحد للدوران</li>
                  <li>• اسحب بإصبعين للتحريك</li>
                  <li>• اقرص للتكبير/التصغير</li>
                  <li>• اضغط زر AR للعرض الحقيقي</li>
                </ul>
              </div>

              {/* AR Features */}
              <div className="mb-3 md:mb-5 p-3 md:p-4 bg-purple-500/20 rounded-lg border border-purple-500/30">
                <h3 className="text-white text-xs md:text-sm font-medium mb-1.5 md:mb-2 text-right">
                  ✨ مميزات الواقع المعزز
                </h3>
                <ul className="space-y-0.5 md:space-y-1 text-gray-300 text-[10px] md:text-xs text-right">
                  <li>• كشف تلقائي للأسطح</li>
                  <li>• تثبيت على الطاولة</li>
                  <li>• إضاءة وظلال واقعية</li>
                  <li>• تحجيم تلقائي</li>
                </ul>
              </div>

              {/* Device Support */}
              <div className="mb-3 md:mb-5 p-3 md:p-4 bg-green-500/20 rounded-lg border border-green-500/30">
                <h3 className="text-white text-xs md:text-sm font-medium mb-1.5 md:mb-2 text-right">
                  📱 الأجهزة المدعومة
                </h3>
                <ul className="space-y-0.5 md:space-y-1 text-gray-300 text-[10px] md:text-xs text-right">
                  <li>• Android: Chrome + ARCore</li>
                  <li>• iOS: Safari + ARKit</li>
                  <li>• Desktop: WebXR</li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 md:space-y-3">
                <button
                  onClick={resetView}
                  className="w-full py-2 md:py-2.5 px-3 md:px-4 rounded-lg font-medium text-xs md:text-sm bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white transition-all duration-300 shadow-lg"
                >
                  🔄 إعادة تعيين العرض
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Instructions Panel - Bottom Left */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="hidden md:block absolute bottom-24 left-4 bg-black/70 backdrop-blur-lg rounded-xl p-4 shadow-xl border border-white/10 max-w-xs z-20"
        >
          <h3 className="text-sm font-bold text-white mb-2 text-right flex items-center justify-end gap-2">
            <span>التحكم بالماوس/اللمس</span>
            <span>🖱️</span>
          </h3>
          <ul className="space-y-1 text-gray-300 text-xs text-right">
            <li className="flex items-center justify-end gap-2">
              <span>السحب للدوران</span>
              <span className="text-blue-400">🔄</span>
            </li>
            <li className="flex items-center justify-end gap-2">
              <span>Ctrl + السحب للتحريك</span>
              <span className="text-green-400">↔️</span>
            </li>
            <li className="flex items-center justify-end gap-2">
              <span>عجلة الماوس للتكبير</span>
              <span className="text-purple-400">🔍</span>
            </li>
          </ul>
        </motion.div>

        {/* AR Status Indicator */}
        {arSupported && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute top-20 md:top-24 left-2 md:left-4 bg-green-500/20 backdrop-blur-lg rounded-lg px-2 md:px-4 py-1.5 md:py-2 border border-green-500/30 z-20"
          >
            <p className="text-green-400 text-xs md:text-sm font-medium flex items-center gap-1.5 md:gap-2">
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-400 rounded-full animate-pulse"></span>
              AR جاهز
            </p>
          </motion.div>
        )}

        {/* Custom Styles for model-viewer */}
        <style jsx global>{`
          model-viewer {
            --poster-color: transparent;
            --progress-bar-color: #3b82f6;
          }

          model-viewer::part(default-ar-button) {
            display: none;
          }

          model-viewer > .hotspot {
            background: rgba(59, 130, 246, 0.8);
            border-radius: 50%;
            border: 2px solid white;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
            width: 20px;
            height: 20px;
          }

          model-viewer > .hotspot:hover {
            background: rgba(59, 130, 246, 1);
            transform: scale(1.2);
          }

          @media (max-width: 768px) {
            model-viewer {
              --min-hotspot-opacity: 0;
            }
          }
        `}</style>
      </div>
    </>
  );
};

export default ARViewer;
