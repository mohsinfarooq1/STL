import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";
import { X } from "lucide-react";

// --- Types ---
export interface ImageData {
  id: string;
  src: string;
  fallbackSrc?: string;
  alt?: string;
  caption?: string;
}

interface GalleryContextType {
  selectedImage: ImageData | null;
  setSelectedImage: (image: ImageData | null) => void;
}

const GalleryContext = React.createContext<GalleryContextType | null>(null);

// --- Physics ---
const spring = {
  type: "spring" as const,
  stiffness: 350,
  damping: 35,
  mass: 1,
};

// --- Components ---

/**
 * Root Gallery Provider
 * Manages the state of the expanded image and renders the Modal.
 */
export function Gallery({ children }: { children: React.ReactNode }) {
  const [selectedImage, setSelectedImage] = React.useState<ImageData | null>(null);

  // Handle escape key
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Lock body scroll when modal is open
  React.useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <GalleryContext.Provider value={{ selectedImage, setSelectedImage }}>
      {children}
      <GalleryModal />
    </GalleryContext.Provider>
  );
}

/**
 * Responsive Masonry Grid
 */
export function GalleryGrid({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4",
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * Individual Gallery Image Thumbnail
 */
export function GalleryImage({
  src,
  fallbackSrc,
  alt,
  caption,
  id,
  className,
}: {
  src: string;
  fallbackSrc?: string;
  alt?: string;
  caption?: string;
  id: string;
  className?: string;
}) {
  const context = React.useContext(GalleryContext);
  if (!context) throw new Error("GalleryImage must be used within a Gallery");

  return (
    <motion.div
      whileHover="hover"
      whileTap="tap"
      className={cn(
        "group relative mb-4 break-inside-avoid cursor-zoom-in rounded-2xl overflow-hidden bg-white border border-stone-200/90 shadow-2xs hover:border-blue-300 hover:shadow-md transition-shadow",
        className
      )}
      onClick={() => context.setSelectedImage({ id, src, fallbackSrc, alt, caption })}
    >
      <div className="relative overflow-hidden bg-stone-100">
        <motion.img
          layoutId={`image-${id}`}
          src={src}
          alt={alt || caption || "Gallery Image"}
          className="w-full h-auto object-cover block"
          variants={{
            hover: { scale: 0.985 },
            tap: { scale: 0.96 },
          }}
          transition={spring}
          onError={(e) => {
            if (fallbackSrc && e.currentTarget.src !== fallbackSrc) {
              e.currentTarget.src = fallbackSrc;
            }
          }}
          referrerPolicy="no-referrer"
        />

        {/* Subtle hover overlay */}
        <motion.div
          variants={{
            hover: { opacity: 1 },
            tap: { opacity: 1 },
          }}
          initial={{ opacity: 0 }}
          className="absolute inset-0 bg-black/10 pointer-events-none"
          transition={{ duration: 0.2 }}
        />
      </div>

      {caption && (
        <div className="px-3.5 py-2.5 bg-white border-t border-stone-100">
          <p className="text-xs sm:text-[13px] font-bold text-stone-800 group-hover:text-[#0A3679] transition-colors leading-snug">
            {caption}
          </p>
        </div>
      )}
    </motion.div>
  );
}

/**
 * Expanded View Modal with Drag-to-Dismiss
 */
function GalleryModal() {
  const context = React.useContext(GalleryContext);
  if (!context) return null;

  const { selectedImage, setSelectedImage } = context;

  return (
    <AnimatePresence>
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Frosted glass backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-2xl"
            onClick={() => setSelectedImage(null)}
          />

          {/* Interactive container for drag gesture */}
          <motion.div
            className="relative z-10 w-full h-full flex flex-col items-center justify-center gap-3 cursor-zoom-out"
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.8}
            onDragEnd={(_, info) => {
              if (
                Math.abs(info.offset.y) > 100 ||
                Math.abs(info.velocity.y) > 300
              ) {
                setSelectedImage(null);
              }
            }}
            onClick={() => setSelectedImage(null)}
          >
            {/* The Shared Element */}
            <motion.img
              layoutId={`image-${selectedImage.id}`}
              src={selectedImage.src}
              alt={selectedImage.alt || selectedImage.caption || "Selected gallery image"}
              className="w-auto h-auto max-w-[92vw] max-h-[82vh] rounded-2xl shadow-2xl object-contain will-change-transform bg-stone-950"
              draggable={false}
              transition={spring}
              onError={(e) => {
                if (
                  selectedImage.fallbackSrc &&
                  e.currentTarget.src !== selectedImage.fallbackSrc
                ) {
                  e.currentTarget.src = selectedImage.fallbackSrc;
                }
              }}
              referrerPolicy="no-referrer"
            />

            {selectedImage.caption && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: 0.08, duration: 0.2 }}
                className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur-md text-white text-xs sm:text-sm font-semibold text-center max-w-lg border border-white/15"
              >
                {selectedImage.caption}
              </motion.p>
            )}
          </motion.div>

          {/* Close Button */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: 0.1, duration: 0.2 }}
            className="absolute top-5 right-5 z-50 p-2.5 bg-white/15 text-white rounded-full backdrop-blur-md hover:bg-white/25 transition-colors cursor-pointer"
            onClick={() => setSelectedImage(null)}
            aria-label="Close gallery"
          >
            <X className="w-5 h-5" />
          </motion.button>
        </div>
      )}
    </AnimatePresence>
  );
}
