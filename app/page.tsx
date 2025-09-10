"use client";

import { useEffect, useState } from "react";
import { Upload, Copy, Sparkles, Check } from "lucide-react";
import { generatePoem } from "@/lib/gemini";
import { useTypingEffect } from "@/components/useTypingEffect";

// home page export
export default function Home() {
  const [image, setImage] = useState<string | null>(null);
  const [poem, setPoem] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingDots, setLoadingDots] = useState(".");
  const [copied, setCopied] = useState(false);

  // simulates dots for poem loading state
  useEffect(() => {
    if (!loading) return;
    const interval = setInterval(() => {
      setLoadingDots((prev) => (prev.length < 3 ? prev + "." : "."));
    }, 500);
    return () => clearInterval(interval);
  }, [loading]);

  // fxn to upload image
  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  }

  // fxn to generate poem
  async function handleGeneratePoem() {
    if (!image) return;
    setLoading(true);
    setPoem("");

    try {
      const result = await generatePoem(image);
      setPoem(result);
    } catch (err) {
      console.error(err);
      setPoem("Oops! Something went wrong generating your poem.");
    } finally {
      setLoading(false);
    }
  }

  // fxn for copy poem button
  function handleCopy() {
    if (!poem) return;
    navigator.clipboard.writeText(poem);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white flex flex-col items-center px-4 py-10">
      {/* hero section */}
      <header className="text-center mb-10">
        <h1 className="text-2xl md:text-4xl font-bold font-literata text-purple-800 mb-2">
          Pic2Poem
        </h1>
        <p className="text-sm md:text-lg text-gray-600">
          Upload an image, let AI weave its story into poetry ✨
        </p>
      </header>

      {/* upload area */}
      <label className="border-2 border-dashed border-purple-300 rounded-xl p-8 w-70 md:w-full max-w-md flex flex-col items-center gap-4 cursor-pointer hover:border-purple-500 transition-colors">
        <Upload size={40} className="text-purple-500" />
        <span className="text-gray-500">Click to image here</span>
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageUpload}
        />
      </label>

      {/* image preview and poem */}
      {image && (
        <div className="mt-8 w-full max-w-4xl flex flex-col md:flex-row gap-6">
          <img
            src={image}
            alt="Uploaded preview"
            className="w-3/4 sm:w-2/3 md:w-1/2 mx-auto rounded-lg shadow-lg object-cover"
          />
          <div className="flex-1 bg-white p-6 rounded-lg shadow-lg flex flex-col justify-between">
            <div className="flex-1">
              {loading ? (
                <p className="animate-pulse text-gray-400">
                  Generating your poem{loadingDots}
                </p>
              ) : (
                <p className="bg-white/90 backdrop-blur-sm p-6 rounded-lg shadow-md font-literata text-lg leading-relaxed">
                  {poem || "Your poem will appear here."}
                </p>
              )}
            </div>
            <div className="flex gap-3 mt-4 justify-center">
              {/* generate poem button */}
              <button
                onClick={handleGeneratePoem}
                className="flex items-center gap-2 px-2 md:px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm md:text-lg cursor-pointer"
              >
                <Sparkles size={18} /> Generate Poem
              </button>
              {/* copy poem button */}
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-2 md:px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors text-sm md:text-lg cursor-pointer"
                disabled={!poem}
              >
                {copied ? (
                  <>
                    <Check size={18} /> Copied!
                  </>
                ) : (
                  <>
                    <Copy size={18} /> Copy Poem
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
