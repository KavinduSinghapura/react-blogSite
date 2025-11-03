import React from "react";

const VideosSection = () => {
  return (
    <section className="py-8 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6">| Latest Videos</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-2 relative h-96 bg-black rounded-xl overflow-hidden shadow-xl">
            <img
              src="https://picsum.photos/seed/product-app-overview/1200/600"
              alt="Main Video"
              className="w-full h-full object-cover opacity-70"
            />
            <div className="absolute inset-0 flex justify-center items-center">
              <div className="w-20 h-20 bg-red-600/80 rounded-full flex items-center justify-center cursor-pointer hover:bg-red-700">
                <span className="text-white text-3xl ml-1">▶</span>
              </div>
            </div>
            <div className="absolute bottom-4 left-4">
              <p className="text-white text-xl font-bold">
                Phase App - A quick overview of the product.
              </p>
              <p className="text-gray-300 text-sm">2 hours ago</p>
            </div>
          </div>

          <div className="lg:col-span-1 flex flex-col space-y-4">
            {[
              "Video 1 Title (Tech)",
              "Video 2 Title (Food)",
              "Video 3 Title (Travel)",
              "Video 4 Title (Travel)",
            ].map((title, index) => (
              <div
                key={index}
                className="flex space-x-3 items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer"
              >
                <div className="w-20 h-16 bg-gray-300 flex-shrink-0 rounded relative">
                  <img
                    src={`https://picsum.photos/seed/${
                      ["video-tech", "video-food", "video-travel"][index % 3] 
                    }/160/128`}
                    alt={title}
                    className="w-full h-full object-cover rounded"
                  />
                  <span className="absolute bottom-1 right-1 text-xs bg-black text-white px-1 rounded-sm">
                    3:45
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-sm hover:text-red-600">
                    {title}
                  </p>
                  <p className="text-xs text-gray-500">Channel Name</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideosSection;