export default function Qualifications({ items }: { items: string[] }) {
  return (
    <section className="p-4 bg-white rounded-xl shadow mb-6">
      <h2 className="text-xl font-semibold mb-3">Qualifications</h2>

      <ul className="list-disc pl-6 space-y-2 text-gray-700">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </section>
  )
}
