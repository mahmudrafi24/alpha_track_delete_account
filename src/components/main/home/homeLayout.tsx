"use client";
import React, { useState } from "react";
import Image from "next/image";

function HomeLayout() {
  const [activeStep, setActiveStep] = useState(0);

  const deleteScene = [
    {
      id: 1,
      name: "Select Item",
      description: "Choose the item you want to delete",
      image: "/Images_1.png",
    },
    {
      id: 2,
      name: "Confirm Selection",
      description: "Review your selection before proceeding",
      image: "/Images_2.png",
    },
    {
      id: 3,
      name: "Delete Action",
      description: "Click delete to remove the item",
      image: "/Images_3.png",
    },
    {
      id: 4,
      name: "Complete",
      description: "Item successfully deleted",
      image: "/Images_4.png",
    },
  ];

  const handleStepClick = (index: number) => {
    setActiveStep(index);
  };

  const handleNext = () => {
    if (activeStep < deleteScene.length - 1) {
      setActiveStep(activeStep + 1);
    }
  };

  const handlePrev = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  };

  return (
    <div className="min-h-screen w-full bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            How{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-pink-500 to-violet-500">
              Delete
            </span>{" "}
            Works
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Follow these simple steps to delete your account safely
          </p>
        </div>

        {/* Step Indicators */}
        <div className="flex items-center justify-center mb-12">
          {deleteScene.map((step, index) => (
            <React.Fragment key={step.id}>
              <button
                onClick={() => handleStepClick(index)}
                className={`relative flex items-center justify-center w-12 h-12 rounded-full font-semibold text-lg transition-all duration-300 cursor-pointer
                  ${
                    index === activeStep
                      ? "bg-linear-to-r from-pink-500 to-violet-500 text-white scale-110 shadow-lg shadow-purple-500/50"
                      : index < activeStep
                      ? "bg-green-500 text-white"
                      : "bg-slate-700 text-gray-400 hover:bg-slate-600"
                  }`}
              >
                {index < activeStep ? (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  index + 1
                )}
                {/* Step label */}
                <span
                  className={`absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs whitespace-nowrap font-medium transition-colors duration-300
                    ${
                      index === activeStep ? "text-purple-400" : "text-gray-500"
                    }`}
                >
                  {step.name}
                </span>
              </button>
              {/* Connector line */}
              {index < deleteScene.length - 1 && (
                <div
                  className={`w-16 md:w-24 h-1 mx-2 rounded-full transition-all duration-500
                    ${index < activeStep ? "bg-green-500" : "bg-slate-700"}`}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Image Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16">
          {deleteScene.map((scene, index) => (
            <div
              key={scene.id}
              onClick={() => handleStepClick(index)}
              className={`relative group cursor-pointer rounded-2xl overflow-hidden transition-all duration-500 transform
                ${
                  index === activeStep
                    ? "scale-105 ring-4 ring-purple-500 shadow-2xl shadow-purple-500/30 z-10"
                    : index < activeStep
                    ? "opacity-60 grayscale-30"
                    : "opacity-40 grayscale hover:opacity-70 hover:grayscale-0"
                }`}
            >
              {/* Step Badge */}
              <div
                className={`absolute top-3 left-3 z-20 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                  ${
                    index === activeStep
                      ? "bg-linear-to-r from-pink-500 to-violet-500 text-white"
                      : index < activeStep
                      ? "bg-green-500 text-white"
                      : "bg-slate-800/80 text-gray-400"
                  }`}
              >
                {index < activeStep ? "✓" : index + 1}
              </div>

              {/* Active Indicator Pulse */}
              {index === activeStep && (
                <div className="absolute inset-0 z-10 pointer-events-none">
                  <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-purple-500 animate-ping opacity-50" />
                </div>
              )}

              {/* Image */}
              <div className="aspect-7/15 relative bg-slate-800 flex items-center justify-center">
                <Image
                  src={scene.image}
                  alt={scene.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay gradient */}
                {/* <div
                  className={`absolute inset-0 transition-opacity duration-300
                    ${
                      index === activeStep
                        ? "bg-gradient-to-t from-purple-900/60 to-transparent"
                        : "bg-slate-900/40"
                    }`}
                /> */}
              </div>

              {/* Content */}
              <div
                className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-300
                  ${
                    index === activeStep
                      ? "translate-y-0 opacity-100"
                      : "translate-y-2 opacity-0"
                  }`}
              >
                <h3 className="text-white font-semibold text-lg">
                  {scene.name}
                </h3>
                <p className="text-gray-300 text-sm mt-1">
                  {scene.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Description Panel */}
        <div className="mt-12 bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-linear-to-r from-pink-500 to-violet-500 flex items-center justify-center text-white font-bold text-xl">
              {activeStep + 1}
            </div>
            <div>
              <h3 className="text-white text-xl font-semibold">
                {deleteScene[activeStep].name}
              </h3>
              <p className="text-gray-400">
                {deleteScene[activeStep].description}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={handlePrev}
            disabled={activeStep === 0}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2
              ${
                activeStep === 0
                  ? "bg-slate-800 text-gray-600 cursor-not-allowed"
                  : "bg-slate-700 text-white hover:bg-slate-600"
              }`}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Previous
          </button>
          <button
            onClick={handleNext}
            disabled={activeStep === deleteScene.length - 1}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2
              ${
                activeStep === deleteScene.length - 1
                  ? "bg-slate-800 text-gray-600 cursor-not-allowed"
                  : "bg-linear-to-r from-pink-500 to-violet-500 text-white hover:shadow-lg hover:shadow-purple-500/30"
              }`}
          >
            Next
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default HomeLayout;
