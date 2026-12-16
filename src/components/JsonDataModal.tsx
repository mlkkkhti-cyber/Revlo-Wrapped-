import React, { useState } from 'react';
import { X, Code, Upload, Check, AlertCircle, FileText, Image as ImageIcon } from 'lucide-react';
import { RevloWrappedData } from '../types/revlo';
import { DEFAULT_REVLO_WRAPPED_DATA, PRESET_PROFILES } from '../data/demoData';

interface JsonDataModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentData: RevloWrappedData;
  onApplyData: (data: RevloWrappedData) => void;
}

export const JsonDataModal: React.FC<JsonDataModalProps> = ({
  isOpen,
  onClose,
  currentData,
  onApplyData,
}) => {
  const [jsonText, setJsonText] = useState<string>(
    JSON.stringify(currentData, null, 2)
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'json' | 'screenshot' | 'presets'>('json');
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
  const [screenshotApplied, setScreenshotApplied] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleApplyJson = () => {
    try {
      const parsed = JSON.parse(jsonText);
      // Validate mandatory fields
      if (!parsed.username || !parsed.rarest_catch) {
        throw new Error("JSON must include at least 'username' and 'rarest_catch' fields.");
      }
      setErrorMsg(null);
      onApplyData({ ...DEFAULT_REVLO_WRAPPED_DATA, ...parsed });
      onClose();
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Invalid JSON format.');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const parsed = JSON.parse(content);
        setJsonText(JSON.stringify(parsed, null, 2));
        setErrorMsg(null);
      } catch {
        setErrorMsg('Uploaded file is not a valid JSON document.');
      }
    };
    reader.readAsText(file);
  };

  const handleScreenshotUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setScreenshotPreview(dataUrl);

      // Synthesize spotted profile from Revdex screenshot
      const parsedFromScreenshot: RevloWrappedData = {
        ...currentData,
        username: file.name.replace(/\.[^/.]+$/, '').slice(0, 15) || 'RevdexHunter',
        total_catches: currentData.total_catches + 15,
        cards_developed: currentData.cards_developed + 8,
        rarest_catch: {
          ...currentData.rarest_catch,
          image_url: dataUrl,
        },
      };

      setJsonText(JSON.stringify(parsedFromScreenshot, null, 2));
      setScreenshotApplied(true);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="w-full max-w-lg bg-[#0F1117] border border-white/15 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Code className="w-4 h-4 text-amber-400" />
            <h3 className="font-heading font-black text-lg text-white uppercase tracking-wider">
              LOAD PLAYER DATA
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-white/10 bg-[#0A0C10]">
          <button
            onClick={() => setActiveTab('json')}
            className={`flex-1 py-3 text-xs font-heading font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors ${
              activeTab === 'json'
                ? 'text-amber-400 border-b-2 border-amber-400 bg-white/5'
                : 'text-[#8E95A5] hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Paste JSON
          </button>

          <button
            onClick={() => setActiveTab('screenshot')}
            className={`flex-1 py-3 text-xs font-heading font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors ${
              activeTab === 'screenshot'
                ? 'text-amber-400 border-b-2 border-amber-400 bg-white/5'
                : 'text-[#8E95A5] hover:text-white'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            Upload Screenshot
          </button>

          <button
            onClick={() => setActiveTab('presets')}
            className={`flex-1 py-3 text-xs font-heading font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors ${
              activeTab === 'presets'
                ? 'text-amber-400 border-b-2 border-amber-400 bg-white/5'
                : 'text-[#8E95A5] hover:text-white'
            }`}
          >
            Presets
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 overflow-y-auto space-y-3 flex-1">
          {activeTab === 'json' && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-[#8E95A5] font-mono-num">
                  Paste raw Revlo in-game player JSON:
                </span>
                <label className="text-xs text-amber-400 hover:text-amber-300 font-mono-num flex items-center gap-1 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  Upload .json file
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <textarea
                value={jsonText}
                onChange={(e) => setJsonText(e.target.value)}
                rows={12}
                className="w-full p-3 rounded-xl bg-[#050608] border border-white/10 font-mono-num text-xs text-amber-300/90 focus:outline-none focus:border-amber-400/60 resize-none"
                placeholder="Paste player JSON here..."
              />
            </div>
          )}

          {activeTab === 'screenshot' && (
            <div className="space-y-3">
              <p className="text-xs text-[#8E95A5]">
                Upload a Revlo game screenshot or Revdex capture. We'll use the image as your 1-of-1 Mythic Card asset and calibrate your Wrapped report.
              </p>

              <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-white/20 hover:border-amber-400/50 rounded-xl bg-[#050608] cursor-pointer transition-colors">
                <Upload className="w-8 h-8 text-amber-400 mb-2" />
                <span className="font-heading font-bold text-sm text-white uppercase tracking-wider">
                  Select Screenshot from Photos
                </span>
                <span className="text-[10px] font-mono-num text-[#8E95A5] mt-1">
                  Supports PNG, JPG, WebP
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleScreenshotUpload}
                  className="hidden"
                />
              </label>

              {screenshotPreview && (
                <div className="p-3 rounded-xl bg-[#050608] border border-white/10 flex items-center gap-3">
                  <img
                    src={screenshotPreview}
                    alt="Preview"
                    className="w-14 h-14 object-cover rounded-lg border border-white/20"
                  />
                  <div>
                    <span className="text-xs font-heading font-bold text-white block">
                      Custom Spot Screenshot Loaded
                    </span>
                    <span className="text-[10px] font-mono-num text-emerald-400">
                      Mapped to 1-of-1 Mythic Card stage
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'presets' && (
            <div className="space-y-2">
              <span className="text-xs text-[#8E95A5] font-mono-num block mb-2">
                Choose a pre-configured spotter profile:
              </span>
              {PRESET_PROFILES.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => {
                    setJsonText(JSON.stringify(preset.data, null, 2));
                    onApplyData(preset.data);
                    onClose();
                  }}
                  className="w-full p-3 rounded-xl bg-[#050608] hover:bg-white/5 border border-white/10 hover:border-amber-400/50 flex items-center justify-between text-left transition-colors"
                >
                  <div>
                    <span className="font-heading font-black text-sm text-white block">
                      {preset.name}
                    </span>
                    <span className="text-[11px] font-mono-num text-[#8E95A5]">
                      {preset.subtitle}
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-300 font-heading font-bold text-xs uppercase">
                    LOAD
                  </span>
                </button>
              ))}
            </div>
          )}

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-2 p-4 border-t border-white/10 bg-[#0A0C10]">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-heading font-bold text-xs uppercase tracking-wider"
          >
            Cancel
          </button>
          <button
            onClick={handleApplyJson}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-heading font-black text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-lg shadow-amber-500/20 active:scale-95 transition-transform"
          >
            <Check className="w-4 h-4" />
            Apply & Launch
          </button>
        </div>
      </div>
    </div>
  );
};
