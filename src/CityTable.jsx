import React from "react";

const CityTable = ({ history }) => {
  if (history.length === 0) return null;

  return (
    <div className="w-full max-w-2xl bg-white/20 backdrop-blur-lg rounded-2xl p-5 shadow-lg text-white">
      <h2 className="text-xl font-bold mb-4">📋 Search History</h2>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-white/10 text-left">
            <th className="p-2 text-left">City</th>
            <th className="p-2 text-left">Country</th>
            <th className="p-2 text-left">Temp (°C)</th>
            <th className="p-2 text-left">Weather</th>
          </tr>
        </thead>
        <tbody>
          {history.map((item, index) => (
            <tr key={index} className="hover:bg-white/10 transition text-center">
              <td className="p-2">{item.name}</td>
              <td className="p-2">{item.country}</td>
              <td className="p-2">{item.temp}</td>
              <td className="p-2 capitalize">{item.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CityTable;
