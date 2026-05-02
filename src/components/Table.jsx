export default function Table({ data }) {
  return (
    <div className="mt-6 bg-card backdrop-blur-glass rounded-2xl border border-white/10 overflow-hidden">

      <div className="overflow-x-auto">
        <table className="w-full text-sm">

          <thead className="bg-black/40 text-gray-400">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-left">Wish</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item, i) => (
              <tr
                key={i}
                className="border-t border-white/5 hover:bg-white/5 transition"
              >
                <td className="p-3 font-medium">{item.name}</td>

                <td className="p-3 text-center">
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      item.attending === "Yes"
                        ? "bg-green-500/20 text-green-400"
                        : item.attending === "No"
                        ? "bg-red-500/20 text-red-400"
                        : "bg-gray-500/20 text-gray-300"
                    }`}
                  >
                    {item.attending}
                  </span>
                </td>

                <td className="p-3 text-gray-300 truncate max-w-xs">
                  {item.wish}
                </td>

                <td className="p-3 text-center text-gray-400">
                  {new Date(item.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}