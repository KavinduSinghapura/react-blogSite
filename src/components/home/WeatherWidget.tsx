import React from "react";
import { SunLargeIcon, CloudIcon } from "../ui/Icons";

const customStyles = `
/* Utility class to simulate the deep shadow and large rounded corners */
.card-style {
    border-radius: 1.25rem; /* 20px */
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

/* Custom Styles for the Graph/Line */
.weather-line {
    fill: none;
    stroke: #ffbb33; /* Soft yellow color for the line */
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
}

/* Gradient backgrounds for the colored cards */
.bg-ankara { background: linear-gradient(135deg, #ff5f6d 0%, #ffc371 100%); }
.bg-alaska { background: linear-gradient(135deg, #43cea2 0%, #185a9d 100%); }
.bg-berlin { background: linear-gradient(135deg, #4cd882 0%, #4cbe62 100%); } /* Green gradient */
.bg-paris { background: linear-gradient(135deg, #7f00ff 0%, #e100ff 100%); }
`;

const WeatherWidget = () => {
  return (
    <>
      <style>{customStyles}</style>

      <section className="container mx-auto px-4 py-8 bg-gray-50">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          <div className="lg:col-span-2 p-6 bg-white card-style">
        
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center space-x-3">
                <SunLargeIcon className="w-10 h-10 text-orange-400" />
                <div>
                  <p className="text-4xl font-light text-gray-900 leading-none">
                    29<sup className="text-xl">°C</sup>
                  </p>
                  <div className="text-xs text-gray-500 mt-1">
                    <p>Precipitation: 2%</p>
                    <p>Humidity: 70%</p>
                    <p>Wind: 3 Km/h</p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <h4 className="font-semibold text-gray-800">New York, NY</h4>
                <p className="text-sm text-gray-500">Wednesday 04:00</p>
              </div>
            </div>

       
            <div className="relative h-32 w-full mb-4">
              <svg
                viewBox="0 0 100 30"
                preserveAspectRatio="none"
                className="w-full h-full"
              >
                <path
                  className="weather-line"
                  d="M0 18 C 10 25, 20 10, 30 15 C 40 20, 50 5, 60 10 C 70 15, 80 28, 90 19 C 95 16, 100 20"
                />
                <text x="35" y="14" className="text-[5px] fill-gray-500">
                  25
                </text>
                <text x="55" y="9" className="text-[5px] fill-gray-500">
                  21
                </text>
                <text x="5" y="5" className="text-[4px] fill-gray-500">
                  5 AM
                </text>
                <text x="30" y="5" className="text-[4px] fill-gray-500">
                  11 AM
                </text>
                <text x="55" y="5" className="text-[4px] fill-gray-500">
                  5 PM
                </text>
                <text x="80" y="5" className="text-[4px] fill-gray-500">
                  11 PM
                </text>
              </svg>
            </div>

        
            <div className="grid grid-cols-8 text-center text-xs border-t pt-4 mt-2">
              <div className="flex flex-col items-center p-2 rounded-xl bg-gray-100">
                <p className="font-bold text-gray-800">Tue</p>
                <SunLargeIcon className="w-6 h-6 my-1 text-orange-400" />
                <p className="font-bold">29°</p>
                <p className="text-gray-500">20°</p>
              </div>
              {["Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue"].map(
                (day, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center p-2"
                  >
                    <p className="font-medium text-gray-800">{day}</p>
                    {day === "Sat" || day === "Sun" ? (
                      <SunLargeIcon className="w-6 h-6 my-1 text-yellow-500" />
                    ) : (
                      <CloudIcon />
                    )}
                    <p className="font-medium">{27 - index}°</p>
                    <p className="text-gray-500">{20 - index}°</p>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-2 gap-6">

            <div className="p-4 card-style bg-ankara text-white relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-xs font-semibold mb-1">Precipitation: 0%</p>
                <p className="text-xs font-semibold mb-3">
                  Humidity: 41%
                  <br />
                  Wind: 27 Km/h
                </p>
                <h4 className="text-base font-bold mb-4">Ankara</h4>
                <p className="text-xs mb-6">Tuesday 2:00 PM</p>
                <p className="text-6xl font-bold leading-none">
                  32<sup className="text-3xl">°C</sup>
                </p>
              </div>
              <SunLargeIcon className="w-20 h-20 absolute -top-4 -right-4 opacity-50 text-white" />
            </div>

            <div className="p-4 card-style bg-alaska text-white relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-xs font-semibold mb-1">Precipitation: 10%</p>
                <p className="text-xs font-semibold mb-3">
                  Humidity: 32%
                  <br />
                  Wind: 16 Km/h
                </p>
                <h4 className="text-base font-bold mb-4">Alaska</h4>
                <p className="text-xs mb-6">Tuesday 8:00 AM</p>
                <p className="text-6xl font-bold leading-none">
                  16<sup className="text-3xl">°C</sup>
                </p>
              </div>
              <CloudIcon className="w-20 h-20 absolute -top-4 -right-4 opacity-50 text-white" />
            </div>


            <div className="p-4 card-style bg-berlin text-white relative overflow-hidden">
              <div
                className="absolute inset-0 z-0 opacity-20 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://placehold.co/400x300/10b981/ffffff?text=Green+Field')`,
                }}
              ></div>
              <div className="relative z-10">
                <p className="text-xs font-semibold mb-1">Precipitation: 70%</p>
                <p className="text-xs font-semibold mb-3">
                  Humidity: 50%
                  <br />
                  Wind: 14 Km/h
                </p>
                <h4 className="text-base font-bold mb-4">Berlin</h4>
                <p className="text-xs mb-6">Tuesday 1:00 PM</p>
                <p className="text-6xl font-bold leading-none">
                  24<sup className="text-3xl">°C</sup>
                </p>
              </div>
              <svg
                className="w-20 h-20 absolute -top-4 -right-4 opacity-50 text-white z-10"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M17.5 18H5.5A4.5 4.5 0 014 9.5C4 7.02 6.02 5 8.5 5c1.45 0 2.73.68 3.56 1.74A4.5 4.5 0 0117.5 7.5a4.5 4.5 0 01-.13 9.99z"
                  fill="currentColor"
                />
                <path
                  d="M12 20a1 1 0 00-1 1v2a1 1 0 002 0v-2a1 1 0 00-1-1zM7 20a1 1 0 00-1 1v2a1 1 0 002 0v-2a1 1 0 00-1-1zM17 20a1 1 0 00-1 1v2a1 1 0 002 0v-2a1 1 0 00-1-1z"
                  fill="currentColor"
                />
              </svg>
            </div>

            <div className="p-4 card-style bg-paris text-white relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-xs font-semibold mb-1">Precipitation: 10%</p>
                <p className="text-xs font-semibold mb-3">
                  Humidity: 44%
                  <br />
                  Wind: 14 Km/h
                </p>
                <h4 className="text-base font-bold mb-4">Paris</h4>
                <p className="text-xs mb-6">Tuesday 10:00 PM</p>
                <p className="text-6xl font-bold leading-none">
                  27<sup className="text-3xl">°C</sup>
                </p>
              </div>
              <svg
                className="w-20 h-20 absolute -top-4 -right-4 opacity-50 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 3a9 9 0 109 9c0-.25-.01-.5-.03-.75A7.5 7.5 0 0112 3z" />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WeatherWidget;