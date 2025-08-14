import React from 'react';
import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"
import { useNavigate } from 'react-router-dom';
import GradientButton from '@/components/ui/button-1';
 
export function SplineSceneBasic() {
  const navigate = useNavigate();

  return (
    <Card className="w-full min-h-[800px] md:min-h-[400px] lg:min-h-[350px] bg-black/[0.96] relative overflow-hidden">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />
      
      <div className="flex h-full flex-col md:flex-row">
        {/* Left content */}
        <div className="flex-1 p-8 relative z-10 flex flex-col items-center md:items-start justify-center text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 md:mb-0">
            <span className="text-white">
              Unlock Time.<br />
              Explode Growth.<br />
            </span>
            <span className="text-[#730404]">Win More Clients.</span>
          </h1>
          <p className="mt-6 text-white max-w-lg text-xl leading-relaxed">
            You're wasting hours doing what AI can do in seconds. 
            We build hands-free automation so your business runs 24/7 — even while you sleep.
          </p>
          <div className="flex flex-col md:flex-row gap-4 mt-8 w-full md:w-auto">
            <GradientButton 
              onClick={() => navigate('/consultation')}
              width="100%"
              height="50px"
              className="md:w-[180px]"
            >
              Start Now
            </GradientButton>
            <GradientButton
              onClick={() => document.getElementById('case-study-section')?.scrollIntoView({ behavior: 'smooth' })}
              width="100%"
              height="50px"
              className="md:w-[180px]"
            >
              Learn More
            </GradientButton>
          </div>
        </div>

        {/* Right content */}
<div className="flex-1 relative h-[300px] md:h-[450px] lg:h-[500px]">
  <SplineScene 
    scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
    className="w-full h-full object-contain"
  />
</div>
      </div>
    </Card>
  )
}