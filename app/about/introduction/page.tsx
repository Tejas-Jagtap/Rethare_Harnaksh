"use client";

import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { FaUsers, FaMapMarkedAlt, FaLeaf, FaTrophy } from "react-icons/fa";

export default function IntroductionPage() {
  const { t, language } = useLanguage();
  const males = language === "en" ? "3,609" : "३,६०९";
  const females = language === "en" ? "3,367" : "३,३६७";

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="bg-[#140E36] text-white rounded-lg p-6 sm:p-8 mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            {t("nav.about.introduction")}
          </h1>
          <p className="text-base sm:text-lg opacity-90">
            {t("intro.subtitle")}
          </p>
        </div>

        {/* Welcome Section */}
        <section className="bg-white rounded-lg shadow-lg p-6 sm:p-8 mb-8">
          <div className="flex items-center mb-6">
            <FaUsers className="text-4xl sm:text-5xl text-government-orange mr-4" />
            <h2 className="text-2xl sm:text-3xl font-bold text-government-blue">
              {t("intro.welcome")}
            </h2>
          </div>
          <div className="prose max-w-none">
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-4">
              {t("intro.welcomeMessage")}
            </p>
          </div>
        </section>

        {/* Key Statistics */}
        <section className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-government-blue mb-6">
            {t("intro.keyStatistics")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
              <div className="bg-government-orange bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaUsers className="text-3xl text-government-orange" />
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-government-orange mb-2">
                {language === "en" ? "6,976" : "६,९७६"}
              </h3>
              <p className="text-gray-700 text-sm sm:text-base">
                {t("intro.totalPopulation")}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                {t("intro.males")}: {males} | {t("intro.females")}: {females}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
              <div className="bg-government-green bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaMapMarkedAlt className="text-3xl text-government-green" />
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-government-green mb-2">
                {language === "en" ? "1,466" : "१,४६६"}
              </h3>
              <p className="text-gray-700 text-sm sm:text-base">
                {t("intro.households")}
              </p>
              {/* <p className="text-xs text-gray-500 mt-2">
                {t("intro.averageSize")}: 3.4 {t("intro.members")}
              </p> */}
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
              <div className="bg-[#140E36] bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaLeaf className="text-3xl text-government-blue" />
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-government-blue mb-2">
                {language === "en" ? "1,677" : "१,६७७"}
              </h3>
              <p className="text-gray-700 text-sm sm:text-base">
                {t("intro.totalArea")}
              </p>
              {/* <p className="text-xs text-gray-500 mt-2">
                {t("intro.agriculturalLand")}:{" "}
                {language === "en" ? "1,677" : "१,६७७"}
              </p> */}
            </div>

            {/* Trophy */}

            {/* <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
              <div className="bg-orange-600 bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaTrophy className="text-3xl text-orange-600" />
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-orange-600 mb-2">
                18
              </h3>
              <p className="text-gray-700 text-sm sm:text-base">
                {t("intro.awardsReceived")}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                {t("intro.stateNationalLevel")}
              </p>
            </div> */}
          </div>
        </section>

        {/* Geographic Information */}
        <section className="bg-white rounded-lg shadow-lg p-6 sm:p-8 mb-8">
          <div className="flex items-center mb-6">
            <FaMapMarkedAlt className="text-4xl sm:text-5xl text-government-green mr-4" />
            <h2 className="text-2xl sm:text-3xl font-bold text-government-blue">
              {t("intro.geographicInfo")}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-bold text-government-blue mb-3">
                {t("intro.location")}
              </h3>
              <div className="space-y-2 text-gray-700">
                <div className="flex justify-between border-b pb-2">
                  <span className="font-semibold">{t("intro.district")}:</span>
                  <span>{t("header.district")}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="font-semibold">{t("intro.taluka")}:</span>
                  <span>{t("header.Taluka")}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="font-semibold">{t("intro.state")}:</span>
                  <span>{t("intro.maharashtra")}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="font-semibold">{t("intro.pinCode")}:</span>
                  <span>{language === "en" ? "415302" : "४१५३०२"}</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-government-blue mb-3">
                {t("intro.landDistribution")}
              </h3>
              <div className="space-y-2 text-gray-700">
                <div className="flex justify-between border-b pb-2">
                  <span className="font-semibold">
                    {t("intro.agriculturalLandArea")}:
                  </span>
                  <span>
                    {language === "en" ? "1,557.46 hectares" : "१५५७.४६ हेक्टर"}
                  </span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="font-semibold">
                    {t("intro.residentialArea")}:
                  </span>
                  <span>{language === "en" ? "165 acres" : "१६५ एकर"}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="font-semibold">
                    {t("intro.forestLand")}:
                  </span>
                  <span>{language === "en" ? "0 acres" : "० एकर"}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="font-semibold">{t("intro.other")}:</span>
                  <span>
                    {language === "en" ? "27.79 hectares" : "२७.७९ हेक्टर"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Infrastructure */}
        <section className="bg-white rounded-lg shadow-lg p-6 sm:p-8 mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-government-blue mb-6">
            {t("intro.basicInfrastructure")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="border-l-4 border-government-orange pl-4">
              <h3 className="font-bold text-lg mb-2">{t("intro.education")}</h3>
              <ul className="space-y-1 text-gray-700 text-sm sm:text-base">
                <li>
                  •{" "}
                  {language === "en"
                    ? "Primary Schools: 7"
                    : "प्राथमिक शाळा: ७"}
                </li>
                <li>
                  •{" "}
                  {language === "en"
                    ? "Secondary Schools: 20+"
                    : "माध्यमिक शाळा: २०+"}
                </li>
                <li>
                  •{" "}
                  {language === "en"
                    ? "Anganwadi Centers: 1"
                    : "आंगणवाडी केंद्रे: १"}
                </li>
                <li>• {language === "en" ? "Libraries: 0" : "ग्रंथालये: ०"}</li>
              </ul>
            </div>
            <div className="border-l-4 border-government-green pl-4">
              <h3 className="font-bold text-lg mb-2">{t("intro.health")}</h3>
              <ul className="space-y-1 text-gray-700 text-sm sm:text-base">
                <li>
                  •{" "}
                  {language === "en"
                    ? "Primary Health Center: 1"
                    : "प्राथमिक आरोग्य केंद्र: १"}
                </li>
                <li>
                  •{" "}
                  {language === "en"
                    ? "Sub Health Centers: 1"
                    : "उप आरोग्य केंद्र: १"}
                </li>
                <li>
                  •{" "}
                  {language === "en"
                    ? "Private Clinics: 3+"
                    : "खाजगी क्लिनिक: ३+"}
                </li>
                <li>• {language === "en" ? "Pharmacies: 0" : "फार्मसी: ०"}</li>
              </ul>
            </div>
            <div className="border-l-4 border-government-blue pl-4">
              <h3 className="font-bold text-lg mb-2">
                {t("intro.connectivity")}
              </h3>
              <ul className="space-y-1 text-gray-700 text-sm sm:text-base">
                <ul>
                  <li>
                    • {language === "en" ? "Paved Roads" : "पक्के रस्ते"}:{" "}
                    {language === "en" ? "Available" : "उपलब्ध"}
                  </li>
                  <li>
                    • {language === "en" ? "Bus Service" : "बस सेवा"}:{" "}
                    {language === "en" ? "Available" : "उपलब्ध"}
                  </li>
                  <li>
                    • {language === "en" ? "Internet" : "इंटरनेट"}:{" "}
                    {language === "en" ? "Fiber Optic" : "फायबर ऑप्टिक"}
                  </li>
                  <li>
                    • {language === "en" ? "Mobile Coverage" : "मोबाईल कव्हरेज"}
                    : 100%
                  </li>
                </ul>
              </ul>
            </div>
            {/* <div className="border-l-4 border-red-500 pl-4">
              <h3 className="font-bold text-lg mb-2">
                {t("intro.waterSanitation")}
              </h3>
              <ul className="space-y-1 text-gray-700 text-sm sm:text-base">
                <li>
                  • {t("intro.pipedWater")}: 80% {t("intro.coverage")}
                </li>
                <li>
                  • {t("intro.toilets")}: 100% {t("intro.households")}
                </li>
                <li>
                  • {t("intro.drainage")}: {t("intro.coveredDrains")}
                </li>
                <li>
                  • {t("intro.wasteManagement")}: {t("intro.daily")}
                </li>
              </ul>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="font-bold text-lg mb-2">
                {t("intro.electricity")}
              </h3>
              <ul className="space-y-1 text-gray-700 text-sm sm:text-base">
                <li>• {t("intro.electrification")}: 100%</li>
                <li>
                  • {t("intro.streetLights")}: {t("intro.ledSolar")}
                </li>
                <li>
                  • {t("intro.agriculturalPower")}: {t("intro.threePhase")}
                </li>
                <li>
                  • {t("intro.backup")}: {t("intro.transformers")}: 3
                </li>
              </ul>
            </div> */}
          </div>
        </section>

        {/* Economy */}
        {/* <section className="bg-[#B3CFE5] text-[#140E36] rounded-lg p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">
            {t("intro.economyLivelihood")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-xl font-bold mb-3">
                {t("intro.primarySector")}
              </h3>
              <ul className="space-y-2 text-sm sm:text-base">
                <li>• {t("intro.agriculture")}: 65%</li>
                <li>• {t("intro.animalHusbandry")}: 15%</li>
                <li>• {t("intro.fishing")}: 3%</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">
                {t("intro.secondarySector")}
              </h3>
              <ul className="space-y-2 text-sm sm:text-base">
                <li>• {t("intro.smallIndustries")}: 8%</li>
                <li>• {t("intro.manufacturing")}: 4%</li>
                <li>• {t("intro.construction")}: 3%</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">
                {t("intro.tertiarySector")}
              </h3>
              <ul className="space-y-2 text-sm sm:text-base">
                <li>• {t("intro.services")}: 7%</li>
                <li>• {t("intro.trade")}: 4%</li>
                <li>• {t("intro.governmentJobs")}: 3%</li>
              </ul>
            </div>
          </div>
        </section> */}
      </div>
    </main>
  );
}
