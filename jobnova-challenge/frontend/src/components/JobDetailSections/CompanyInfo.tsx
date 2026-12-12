export default function CompanyInfo({
  name,
  founded,
  location,
  employees,
}: {
  name: string
  founded: string
  location: string
  employees: string
}) {
  return (
    <section className="p-4 bg-white rounded-xl shadow mb-6">
      <h2 className="text-xl font-semibold mb-3">Company</h2>

      <div className="space-y-2 text-gray-700">
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Founded:</strong> {founded}</p>
        <p><strong>Location:</strong> {location}</p>
        <p><strong>Employees:</strong> {employees}</p>
      </div>
    </section>
  )
}
