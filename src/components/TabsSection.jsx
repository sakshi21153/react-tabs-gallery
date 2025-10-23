import React, { useState } from "react";
import TabButton from "./TabButton";

const TabsSection = () => {
  const [activeTab, setActiveTab] = useState("About Me");

  const tabContent = {
    "About Me": `Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome company for 3 years now.
I was born and raised in Albany, NY and have been living in Santa Carla for the past 10 years with my wife Tiffany and my 4-year-old twin daughters — Emma and Ella. Both are just starting school, so my calendar is usually blocked between 9–10 AM.`,
    Experiences: `I have 8+ years of experience in Sales and CRM, focusing on enterprise SaaS solutions and long-term client success.`,
    Recommended: `Dave is reliable, proactive, and always positive — highly recommended for leadership and customer-success roles.`,
  };

  return (
    <div className="w-full max-w-2xl bg-[#2b2e35] backdrop-blur-lg rounded-2xl p-6 shadow-md shadow-black">

      {/* Tabs Strip */}
      <div className="flex justify-between items-center gap-3 mb-5 bg-black p-1 rounded-xl transition-all duration-500">
        {Object.keys(tabContent).map((tab) => (
          <TabButton
            key={tab}
            label={tab}
            active={activeTab === tab}
            onClick={() => setActiveTab(tab)}
          />
        ))}
      </div>

      {/* Tab Content */}
      <div className="h-40 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-700 transition-all duration-500">
        <p className="text-gray-200 leading-relaxed whitespace-pre-line text-sm">
          {tabContent[activeTab]}
        </p>
      </div>
    </div>
  );
};

export default TabsSection;
