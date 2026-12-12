import { useEffect, useState } from 'react'
import './App.css'

type Listing = {
  id: number
  student_id: number
  area_id: number
  title: string
  address: string
  area: string
  lister: string
  rent: string
  bedrooms: number
  bathrooms: string
  furnished: boolean
  available_from: string
  available_to: string
  description: string | null
  status: string
  amenities: string[]
}
type Student = { id: number; name: string }
type Area = { id: number; name: string }
type Amenity = { name: string }

const emptyForm = {
  title: '',
  address: '',
  area_id: '',
  rent: '',
  bedrooms: '',
  bathrooms: '',
  furnished: false,
  available_from: '',
  available_to: '',
  description: '',
  status: 'active',
  amenities: [] as string[],
}

const emptyFilters = { area_id: '', min_rent: '', max_rent: '', amenities: [] as string[] }

const API = 'http://localhost:8000'

function App() {
  const [listings, setListings] = useState<Listing[]>([])
  const [students, setStudents] = useState<Student[]>([])
  const [areas, setAreas] = useState<Area[]>([])
  const [amenities, setAmenities] = useState<Amenity[]>([])
  const [viewerId, setViewerId] = useState<number | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [page, setPage] = useState<'list' | 'form'>('list')
  const [filters, setFilters] = useState(emptyFilters)
  const [stats, setStats] = useState<any>(null)

  function loadListings() {
    const query = new URLSearchParams()
    if (filters.area_id) query.append('area_id', filters.area_id)
    if (filters.min_rent) query.append('min_rent', filters.min_rent)
    if (filters.max_rent) query.append('max_rent', filters.max_rent)
    filters.amenities.forEach((a) => query.append('amenities', a))

    fetch(`${API}/api/listings?${query}`)
      .then((res) => res.json())
      .then((data) => setListings(data))

    fetch(`${API}/api/listings/stats?${query}`)
      .then((res) => res.json())
      .then((data) => setStats(data))
  }

  useEffect(() => {
    loadListings()
  }, [filters])

  useEffect(() => {
    fetch(`${API}/api/qreads/students`).then((r) => r.json()).then(setStudents)
    fetch(`${API}/api/qreads/areas`).then((r) => r.json()).then(setAreas)
    fetch(`${API}/api/qreads/amenities`).then((r) => r.json()).then(setAmenities)
  }, [])

  function deleteListing(id: number) {
    fetch(`${API}/api/listings/${id}`, { method: 'DELETE' }).then(() => loadListings())
  }

  function saveListing(e: React.FormEvent) {
    e.preventDefault()
    if (viewerId === null) {
      alert('Choose who you are in "Viewing as" first.')
      return
    }
    const body = {
      ...form,
      student_id: viewerId,
      area_id: Number(form.area_id),
      rent: Number(form.rent),
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
    }
    let url = `${API}/api/listings`
    let method = 'POST'
    if (editingId !== null) {
      url = `${API}/api/listings/${editingId}`
      method = 'PUT'
    }

    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }).then((res) => {
      if (!res.ok) {
        alert('Save failed. Check the fields (dates, rent, etc.).')
        return
      }
      cancelEdit()
      loadListings()
    })
  }

  function startEdit(l: Listing) {
    setEditingId(l.id)
    setPage('form')
    setForm({
      title: l.title,
      address: l.address,
      area_id: String(l.area_id),
      rent: l.rent,
      bedrooms: String(l.bedrooms),
      bathrooms: l.bathrooms,
      furnished: l.furnished,
      available_from: l.available_from,
      available_to: l.available_to,
      description: l.description || '',
      status: l.status,
      amenities: l.amenities,
    })
  }

  function cancelEdit() {
    setEditingId(null)
    setForm(emptyForm)
    setPage('list')
  }

  function setField(name: string, value: string | boolean | string[]) {
    setForm({ ...form, [name]: value })
  }

  function toggleAmenity(name: string) {
    if (form.amenities.includes(name)) {
      setField('amenities', form.amenities.filter((a) => a !== name))
    } else {
      setField('amenities', [...form.amenities, name])
    }
  }

  function setFilter(name: string, value: string | string[]) {
    setFilters({ ...filters, [name]: value })
  }

  function toggleFilterAmenity(name: string) {
    if (filters.amenities.includes(name)) {
      setFilter('amenities', filters.amenities.filter((a) => a !== name))
    } else {
      setFilter('amenities', [...filters.amenities, name])
    }
  }

  return (
    <div className="app">
      <h1>Boiler Sublease</h1>

      <label>
        Viewing as:{' '}
        <select
          value={viewerId ?? ''}
          onChange={(e) => setViewerId(e.target.value ? Number(e.target.value) : null)}
        >
          <option value="">-- choose a student --</option>
          {students.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </label>

      {page === 'form' && (
      <>
      <button type="button" onClick={cancelEdit}>← Back to listings</button>
      <h2>{editingId === null ? 'Add a listing' : `Editing listing #${editingId}`}</h2>
      <form onSubmit={saveListing}>
        <input placeholder="Title" required value={form.title}
          onChange={(e) => setField('title', e.target.value)} />
        <input placeholder="Address" required value={form.address}
          onChange={(e) => setField('address', e.target.value)} />

        <select required value={form.area_id} onChange={(e) => setField('area_id', e.target.value)}>
          <option value="">-- area --</option>
          {areas.map((a) => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>

        <input type="number" placeholder="Rent / month" required min="1" value={form.rent}
          onChange={(e) => setField('rent', e.target.value)} />
        <input type="number" placeholder="Bedrooms (0 = studio)" required min="0" value={form.bedrooms}
          onChange={(e) => setField('bedrooms', e.target.value)} />
        <input type="number" step="0.5" placeholder="Bathrooms" required min="0.5" value={form.bathrooms}
          onChange={(e) => setField('bathrooms', e.target.value)} />

        <label>
          <input type="checkbox" checked={form.furnished}
            onChange={(e) => setField('furnished', e.target.checked)} />
          Furnished
        </label>

        <label>From: <input type="date" required value={form.available_from}
          onChange={(e) => setField('available_from', e.target.value)} /></label>
        <label>To: <input type="date" required value={form.available_to}
          onChange={(e) => setField('available_to', e.target.value)} /></label>

        <textarea placeholder="Description" value={form.description}
          onChange={(e) => setField('description', e.target.value)} />

        <div>
          Amenities:{' '}
          {amenities.map((a) => (
            <label key={a.name}>
              <input type="checkbox" checked={form.amenities.includes(a.name)}
                onChange={() => toggleAmenity(a.name)} />
              {a.name}{' '}
            </label>
          ))}
        </div>

        {editingId !== null && (
          <select value={form.status} onChange={(e) => setField('status', e.target.value)}>
            <option value="active">active</option>
            <option value="filled">filled</option>
          </select>
        )}

        <button type="submit">{editingId === null ? 'Add listing' : 'Save changes'}</button>
        {editingId !== null && <button type="button" onClick={cancelEdit}>Cancel</button>}
      </form>
      </>
      )}

      {page === 'list' && (
      <div className="layout">
        <aside className="filters">
          <h2>Filters</h2>

          <label>
            Area
            <select value={filters.area_id} onChange={(e) => setFilter('area_id', e.target.value)}>
              <option value="">All areas</option>
              {areas.map((a) => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
          </label>

          <div className="rent-row">
            <label>
              Min rent
              <input type="number" min="0" placeholder="$" value={filters.min_rent}
                onChange={(e) => setFilter('min_rent', e.target.value)} />
            </label>
            <label>
              Max rent
              <input type="number" min="0" placeholder="$" value={filters.max_rent}
                onChange={(e) => setFilter('max_rent', e.target.value)} />
            </label>
          </div>

          <fieldset>
            <legend>Must have</legend>
            {amenities.map((a) => (
              <label key={a.name}>
                <input type="checkbox" checked={filters.amenities.includes(a.name)}
                  onChange={() => toggleFilterAmenity(a.name)} />{' '}
                {a.name}
              </label>
            ))}
          </fieldset>

          <button onClick={() => setFilters(emptyFilters)}>Clear all filters</button>
        </aside>

        <div className="results">
          <div className="results-header">
            <h2>Listings ({listings.length})</h2>
            <button onClick={() => setPage('form')}>+ Add listing</button>
          </div>
          {stats && (
            <p>
              <b>Report:</b> {stats.num_listings} listings | avg rent ${Number(stats.avg_rent).toFixed(2)} |
              min ${stats.min_rent} | max ${stats.max_rent}
            </p>
          )}
          {listings.length === 0 && <p className="muted">No listings match these filters.</p>}
          {listings.map((l) => (
            <div key={l.id} className="card">
              <h3>{l.title}</h3>
              <p className="muted">
                {l.area} · ${l.rent}/mo · {l.bedrooms} bed · posted by {l.lister} · {l.status}
              </p>
              <p>Amenities: {l.amenities.join(', ') || 'none'}</p>
              {l.student_id === viewerId && (
                <>
                  <button onClick={() => startEdit(l)}>Update</button>{' '}
                  <button onClick={() => deleteListing(l.id)}>Delete</button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
      )}
    </div>
  )
}

export default App
