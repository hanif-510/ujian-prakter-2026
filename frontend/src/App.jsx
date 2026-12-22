import { useEffect, useState } from 'react'

export default function App() {
  const [data, setData] = useState([])

  useEffect(() => {
    fetch('/api/mahasiswa/').then(r => r.json()).then(setData)
  }, [])

  return (
    <div>
      <h1>Data Mahasiswa</h1>
      <ul>
        <table border="1" cellPadding="8">
  <thead>
    <tr><th>ID</th><th>Nama</th><th>Jurusan</th><th>IPK</th></tr>
  </thead>
  <tbody>
    {data.map(m => (
      <tr key={m.id}><td>{m.id}</td><td>{m.nama}</td><td>{m.jurusan}</td><td>{m.ipk}</td></tr>
    ))}
  </tbody>
</table>
      </ul>
    </div>
  )
}
