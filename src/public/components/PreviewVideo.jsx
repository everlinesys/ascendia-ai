import { useBranding } from "../../shared/hooks/useBranding";
import VideoPlayer from "../../shared/video/VideoPlayer";

export default function PreviewVideo() {
  const brand = useBranding();
  const theme = brand.theme || {};
  const preview = brand.preview || {};

  const videoId = preview.bunnyVideoId || brand.hero?.bunnyVideoId;
  const poster = brand.hero?.image;

  return (
    <section className="relative overflow-hidden bg-white text-black px-4 py-12 md:py-20 md:px-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">

        {/* 🎥 VIDEO / POSTER CONTAINER */}
        <div 
          className="w-full flex justify-center order-1 lg:order-none" 
          data-aos="fade-right"
        >
          <div className={`w-full overflow-hidden shadow-md ${theme.shape?.radius || "rounded-2xl"}`}>
            {/* If using VideoPlayer, it will inherit the rounded container parent */}
            {/* <VideoPlayer
              videoId={videoId}
              poster={poster}
            /> */}
            <img 
              src={preview.poster || poster} 
              className="w-full h-auto object-cover max-h-[450px]" 
              alt="Course Preview" 
            />
          </div>
        </div>

        {/* 📝 TEXT CONTENT */}
        <div 
          className="space-y-4 md:space-y-6 text-center lg:text-left" 
          data-aos="fade-left"
        >
          {/* Section Heading */}
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight leading-tight">
            {preview.title}{" "}
            <span style={{ color: brand.colors.primary }}>
              {preview.highlight}
            </span>
          </h2>

          {/* Section Description */}
          <p className={`text-base md:text-lg opacity-80 leading-relaxed max-w-2xl mx-auto lg:mx-0 ${theme.text?.body || ""}`}>
            {preview.description || "Take a look inside our interactive curriculum designed to push your skills to the next level."}
          </p>
        </div>

      </div>
    </section>
  );
}