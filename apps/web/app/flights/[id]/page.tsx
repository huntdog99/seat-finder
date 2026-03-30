export default function FlightDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-bold text-gray-900">
        Flight {params.id}
      </h1>
      {/* Seat map — implemented in WP3 */}
    </main>
  );
}
