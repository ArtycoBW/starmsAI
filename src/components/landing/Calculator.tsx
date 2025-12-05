import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { Slider } from "../ui/slider";

const Calculator = () => {
  const [callsPerMonth, setCallsPerMonth] = useState(1000);
  const [voiceAgents, setVoiceAgents] = useState(1);
  const [videoEnabled, setVideoEnabled] = useState(false);
  const [photoEnabled, setPhotoEnabled] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [textEnabled, setTextEnabled] = useState(false);

  const calculatePrice = () => {
    let basePrice = 49;
    basePrice += (callsPerMonth / 1000) * 10;
    basePrice += (voiceAgents - 1) * 20;
    if (videoEnabled) basePrice += 30;
    if (photoEnabled) basePrice += 20;
    if (audioEnabled) basePrice += 15;
    if (textEnabled) basePrice += 25;
    return Math.round(basePrice);
  };

  return (
    <section className="relative py-32 px-4 bg-gradient-to-b from-cosmic-dark to-background overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Calculate your{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              custom pricing
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">
            See how affordable AI automation can be for your business
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative p-8 md:p-12 rounded-3xl bg-card/50 backdrop-blur-sm border-2 border-border overflow-hidden"
        >
          {/* Background glow */}
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />

          <div className="relative z-10 space-y-8">
            {/* Calls Per Month */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label className="text-xl font-semibold">Calls Per Month</Label>
                <span className="text-2xl font-bold text-primary">{callsPerMonth}</span>
              </div>
              <Slider
                value={[callsPerMonth]}
                onValueChange={(value) => setCallsPerMonth(value[0])}
                min={100}
                max={10000}
                step={100}
                className="w-full"
              />
            </div>

            {/* Voice AI Agents */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label className="text-xl font-semibold">Voice AI Agents</Label>
                <span className="text-2xl font-bold text-primary">{voiceAgents}</span>
              </div>
              <Slider
                value={[voiceAgents]}
                onValueChange={(value) => setVoiceAgents(value[0])}
                min={1}
                max={10}
                step={1}
                className="w-full"
              />
            </div>

            {/* Additional Features */}
            <div className="space-y-6 pt-6 border-t border-border">
              <Label className="text-xl font-semibold">Additional Features</Label>

              {/* Video Generation */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="video"
                    checked={videoEnabled}
                    onCheckedChange={(checked) => setVideoEnabled(checked as boolean)}
                  />
                  <label htmlFor="video" className="text-lg font-medium cursor-pointer">
                    Video Generation
                  </label>
                </div>
                {videoEnabled && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="ml-7 space-y-2 text-sm text-muted-foreground"
                  >
                    <div className="flex items-center gap-2">
                      <Checkbox id="midjourney-video" />
                      <label htmlFor="midjourney-video">MidJourney Video</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="kling" />
                      <label htmlFor="kling">Kling 2.5 turbo</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="veo" />
                      <label htmlFor="veo">Google Veo 3.1</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="sora" />
                      <label htmlFor="sora">SORA 2</label>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Photo Generation */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="photo"
                    checked={photoEnabled}
                    onCheckedChange={(checked) => setPhotoEnabled(checked as boolean)}
                  />
                  <label htmlFor="photo" className="text-lg font-medium cursor-pointer">
                    Photo Generation
                  </label>
                </div>
                {photoEnabled && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="ml-7 space-y-2 text-sm text-muted-foreground"
                  >
                    <div className="flex items-center gap-2">
                      <Checkbox id="midjourney-photo" />
                      <label htmlFor="midjourney-photo">MidJourney</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="flux" />
                      <label htmlFor="flux">Flux Nano Banana</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="stable-diff" />
                      <label htmlFor="stable-diff">Stable Diffusion</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="imagen" />
                      <label htmlFor="imagen">Google Imagen 4</label>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Audio */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="audio"
                    checked={audioEnabled}
                    onCheckedChange={(checked) => setAudioEnabled(checked as boolean)}
                  />
                  <label htmlFor="audio" className="text-lg font-medium cursor-pointer">
                    Audio Generation
                  </label>
                </div>
                {audioEnabled && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="ml-7 space-y-2 text-sm text-muted-foreground"
                  >
                    <div className="flex items-center gap-2">
                      <Checkbox id="suno" />
                      <label htmlFor="suno">SUNO v3.5</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="elevenlabs" />
                      <label htmlFor="elevenlabs">11labs Speech</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="transcriber" />
                      <label htmlFor="transcriber">Audio Transcriber</label>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Text */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="text"
                    checked={textEnabled}
                    onCheckedChange={(checked) => setTextEnabled(checked as boolean)}
                  />
                  <label htmlFor="text" className="text-lg font-medium cursor-pointer">
                    Advanced Text AI
                  </label>
                </div>
                {textEnabled && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="ml-7 space-y-2 text-sm text-muted-foreground"
                  >
                    <div className="flex items-center gap-2">
                      <Checkbox id="gpt" />
                      <label htmlFor="gpt">ChatGPT</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="claude" />
                      <label htmlFor="claude">Claude 4.5</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="gemini" />
                      <label htmlFor="gemini">Gemini</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="grok" />
                      <label htmlFor="grok">Grok</label>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Price Display */}
            <div className="pt-8 border-t-2 border-primary/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-lg mb-2">Estimated monthly cost</p>
                  <p className="text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                    ${calculatePrice()}
                  </p>
                </div>
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white text-lg px-8 py-6">
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Calculator;