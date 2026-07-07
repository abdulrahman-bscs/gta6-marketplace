import React, { useEffect, useState } from "react";

export default function PrayerTimes() {
  const [timings, setTimings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "https://api.aladhan.com/v1/timingsByCity?city=Karachi&country=Pakistan&method=2"
    )
      .then((res) => res.json())
      .then((data) => {
        setTimings(data.data.timings);
        setLoading(false);
      })
      .catch((error) => {
        console.error("API Error:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="aboutfile-bg min-h-screen flex items-center justify-center px-4 font-simple">
      <div
        className="w-full max-w-md rounded-2xl border border-white/20 
                   bg-black/45 backdrop-blur-2xl p-8 text-white
                   shadow-[0_0_40px_rgba(0,0,0,0.6)]"
      >
        <h1 className="text-4xl font-black uppercase text-center mb-8">
          <span className="bg-gradient-to-r from-pink-400 via-fuchsia-500 to-cyan-400 
                           bg-clip-text text-transparent">
            Prayer Times
          </span>
        </h1>

        {loading ? (
          <p className="text-center text-xl">Loading...</p>
        ) : (
          <div className="space-y-4 text-2xl font-black uppercase text-center">
            <p>Fajr: <span className="text-cyan-300">{timings.Fajr}</span></p>
            <p>Dhuhr: <span className="text-cyan-300">{timings.Dhuhr}</span></p>
            <p>Asr: <span className="text-cyan-300">{timings.Asr}</span></p>
            <p>Maghrib: <span className="text-cyan-300">{timings.Maghrib}</span></p>
            <p>Isha: <span className="text-cyan-300">{timings.Isha}</span></p>
          </div>
        )}
      </div>
    </div>
  );
}
