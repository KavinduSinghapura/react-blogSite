import React from "react";

const leagueData = [
  {
    rank: 1,
    club: "Manchester City",
    played: 38,
    win: 29,
    draw: 6,
    loss: 3,
    goalsFor: 99,
    goalsAgainst: 26,
    points: 93,
    color: "text-sky-600",
  },
  {
    rank: 2,
    club: "Liverpool",
    played: 38,
    win: 28,
    draw: 8,
    loss: 2,
    goalsFor: 94,
    goalsAgainst: 26,
    points: 92,
    color: "text-red-600",
  },
  {
    rank: 3,
    club: "Chelsea",
    played: 38,
    win: 21,
    draw: 11,
    loss: 6,
    goalsFor: 76,
    goalsAgainst: 33,
    points: 74,
    color: "text-blue-600",
  },
  {
    rank: 4,
    club: "Tottenham Hotspur",
    played: 38,
    win: 22,
    draw: 5,
    loss: 11,
    goalsFor: 69,
    goalsAgainst: 40,
    points: 71,
    color: "text-yellow-600",
  },
  {
    rank: 5,
    club: "Arsenal",
    played: 38,
    win: 22,
    draw: 3,
    loss: 13,
    goalsFor: 61,
    goalsAgainst: 48,
    points: 69,
    color: "text-gray-800",
  },
  {
    rank: 6,
    club: "Manchester United",
    played: 38,
    win: 16,
    draw: 12,
    loss: 10,
    goalsFor: 57,
    goalsAgainst: 57,
    points: 58,
    color: "text-red-800",
  },
];

const SportsSection = () => {
  return (
    <section
      className="sports-section-bg py-12"
      style={{
        backgroundImage:
          "url(https://footballgroundguide.com/app/uploads/2023/09/Icon_AP-12184755.jpg)",
      }}
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white p-4 rounded-xl shadow-lg">
            <h3 className="font-bold text-lg mb-4 text-gray-800">Jan 2022</h3>
            <div className="grid grid-cols-7 gap-1 text-center text-sm">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                <div key={day} className="font-bold text-gray-700">
                  {day}
                </div>
              ))}
              {[...Array(6).fill(null), ...Array(31).keys()]
                .slice(0, 37)
                .map((day, i) => {
                  let dateNum = day !== null ? day + 1 : null;
                  let icon = "";
                  let dayClass =
                    "p-1 rounded text-gray-700 cursor-pointer hover:bg-gray-100";

                  if (dateNum === 3 || dateNum === 17) {
                    dayClass =
                      "p-1 rounded text-white bg-red-600 font-semibold shadow-md cursor-pointer";
                  } else if (dateNum === 1 || dateNum === 12) {
                    dayClass =
                      "p-1 rounded text-white bg-sky-600 font-semibold shadow-md cursor-pointer";
                  } else if (dateNum === 4 || dateNum === 20) {
                    icon = "🏀";
                  } else if (dateNum === 15 || dateNum === 29) {
                    icon = "⚽";
                  }

                  return (
                    <div
                      key={i}
                      className={`flex justify-center items-center h-8 ${dayClass}`}
                    >
                      {dateNum ? icon || dateNum : ""}
                    </div>
                  );
                })}
            </div>
          </div>


          <div className="bg-white p-4 rounded-xl shadow-lg overflow-x-auto">
            <h3 className="font-bold text-lg mb-4 text-gray-800">Club</h3>
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="text-xs text-gray-500 uppercase border-b">
                  <th className="py-2 px-1"></th>
                  <th className="py-2 pr-2">Club</th>
                  <th className="py-2">GP</th>
                  <th className="py-2">W</th>
                  <th className="py-2">D</th>
                  <th className="py-2">L</th>
                  <th className="py-2">GF</th>
                  <th className="py-2">GA</th>
                  <th className="py-2">Pts</th>
                </tr>
              </thead>
              <tbody>
                {leagueData.map((team) => (
                  <tr
                    key={team.rank}
                    className="border-b last:border-b-0 hover:bg-gray-50"
                  >
                    <td className={`py-2 px-1 font-bold ${team.color}`}>
                      {team.rank}
                    </td>
                    <td className="py-2 pr-2 font-semibold text-gray-800">
                      {team.club}
                    </td>
                    <td className="py-2 text-gray-600">{team.played}</td>
                    <td className="py-2 text-gray-600">{team.win}</td>
                    <td className="py-2 text-gray-600">{team.draw}</td>
                    <td className="py-2 text-gray-600">{team.loss}</td>
                    <td className="py-2 text-gray-600">{team.goalsFor}</td>
                    <td className="py-2 text-gray-600">{team.goalsAgainst}</td>
                    <td className="py-2 font-bold text-gray-800">
                      {team.points}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-lg flex flex-col justify-center items-center text-center">
            <p className="text-xs text-gray-500 mb-6 font-medium">
              The Final Rond
            </p>

            <div className="flex items-center space-x-6 w-full justify-center">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-sky-100 border-2 border-sky-400 rounded-full mb-2 flex items-center justify-center">
                  <span className="text-xl font-bold text-sky-600">MC</span>
                </div>
              </div>
              <span className="text-4xl font-extrabold text-red-600 mx-4">
                VS
              </span>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-red-100 border-2 border-red-400 rounded-full mb-2 flex items-center justify-center">
                  <span className="text-xl font-bold text-red-600">LFC</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-500 mt-2 mb-6">
              Sunday, August 8th
            </p>

            <div className="flex space-x-0 rounded-lg overflow-hidden w-full max-w-xs mx-auto">
              <div className="w-1/3 py-2 bg-sky-600 text-white text-sm font-semibold">
                Manchester City
              </div>
              <div className="w-1/6 py-2 bg-gray-800 text-white text-lg font-extrabold">
                00
              </div>
              <div className="w-1/6 py-2 bg-gray-800 text-white text-lg font-extrabold">
                00
              </div>
              <div className="w-1/3 py-2 bg-red-600 text-white text-sm font-semibold">
                Liverpool
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SportsSection;