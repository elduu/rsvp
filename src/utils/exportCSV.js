export function exportToCSV(data, filename = "rsvps.csv") {
  const headers = ["Name", "Attending", "Wish", "Date"];

  const rows = data.map(item => [
    item.name,
    item.attending,
    item.wish,
    item.created_at
  ]);

  const csvContent =
    "data:text/csv;charset=utf-8," +
    [headers, ...rows].map(e => e.join(",")).join("\n");

  const encodedUri = encodeURI(csvContent);

  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", filename);

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}