'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'

interface Student {
  id: number
  emri: string
  mbiemri: string
  klasa: string
  zyrhaKujdestare: string
  ora: string
}

export default function AdminPanel() {
  const router = useRouter()
  const { data: session, status } = useSession()
  const [students, setStudents] = useState<Student[]>([])
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterClass, setFilterClass] = useState('')
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newStudent, setNewStudent] = useState({
    emri: '',
    mbiemri: '',
    klasa: '',
    zyrhaKujdestare: '',
    ora: ''
  })

  useEffect(() => {
    if (status === 'loading') return
    
    if (status === 'unauthenticated' || (session?.user as any)?.role !== 'admin') {
      router.push('/')
      return
    }

    fetchStudents()
  }, [status, session, router])

  useEffect(() => {
    filterStudents()
  }, [searchTerm, filterClass, students])

  const fetchStudents = async () => {
    try {
      const response = await fetch('/api/students')
      const data = await response.json()
      if (response.ok) {
        setStudents(data.students)
        setFilteredStudents(data.students)
      }
    } catch (error) {
      console.error('Error fetching students:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterStudents = () => {
    let filtered = students

    if (filterClass) {
      filtered = filtered.filter(student => 
        student.klasa.toLowerCase() === filterClass.toLowerCase()
      )
    }

    if (searchTerm) {
      filtered = filtered.filter(student =>
        student.emri.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.mbiemri.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.klasa.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredStudents(filtered)
  }

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/students', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newStudent),
      })

      if (response.ok) {
        setShowAddModal(false)
        setNewStudent({
          emri: '',
          mbiemri: '',
          klasa: '',
          zyrhaKujdestare: '',
          ora: ''
        })
        fetchStudents()
      }
    } catch (error) {
      console.error('Error adding student:', error)
    }
  }

  const handleDeleteStudent = async (id: number) => {
    if (!confirm('A jeni të sigurt që dëshironi të fshini këtë nxënës?')) {
      return
    }

    try {
      const response = await fetch(`/api/students?id=${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        fetchStudents()
      }
    } catch (error) {
      console.error('Error deleting student:', error)
    }
  }

  const handleLogout = () => {
    signOut({ callbackUrl: '/' })
  }

  const uniqueClasses = Array.from(new Set(students.map(s => s.klasa)))

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow px-4 sm:px-6 py-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <img 
              src="/logo.svg" 
              alt="Logo" 
              className="w-12 h-12 sm:w-16 sm:h-16 object-contain"
            />
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Admin Panel - Menaxhimi i Nxënësve</h1>
          </div>
          <button
            onClick={handleLogout}
            className="w-full sm:w-auto px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            Logout
          </button>
        </div>

        {/* Add Student Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowAddModal(true)}
            className="w-full sm:w-auto px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 font-medium"
          >
            + Shto Nxënës të Ri
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow p-4 sm:p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                Kërko (Emër, Mbiemër, Klasë)
              </label>
              <input
                id="search"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Shkruaj këtu për të kërkuar..."
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            <div>
              <label htmlFor="filterClass" className="block text-sm font-medium text-gray-700 mb-2">
                Filtro sipas Klasës
              </label>
              <select
                id="filterClass"
                value={filterClass}
                onChange={(e) => setFilterClass(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">Të gjitha klasat</option>
                {uniqueClasses.map(klase => (
                  <option key={klase} value={klase}>{klase}</option>
                ))}
              </select>
            </div>
          </div>
          {(searchTerm || filterClass) && (
            <div className="mt-4">
              <button
                onClick={() => {
                  setSearchTerm('')
                  setFilterClass('')
                }}
                className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
              >
                Pastro filtrat
              </button>
            </div>
          )}
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Lista e Nxënësve ({filteredStudents.length})
            </h2>
          </div>
          
          {/* Mobile View - Cards */}
          <div className="sm:hidden">
            {filteredStudents.length === 0 ? (
              <div className="p-6 text-center text-gray-500">
                Nuk u gjetën nxënës
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {filteredStudents.map((student) => (
                  <div key={student.id} className="p-4 hover:bg-gray-50">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-500">Emri:</span>
                        <span className="text-sm text-gray-900">{student.emri}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-500">Mbiemri:</span>
                        <span className="text-sm text-gray-900">{student.mbiemri}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-500">Klasa:</span>
                        <span className="text-sm text-gray-900">{student.klasa}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-500">Mësuesja Kujdestare:</span>
                        <span className="text-sm text-gray-900">{student.zyrhaKujdestare}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-500">Ora:</span>
                        <span className="text-sm text-gray-900">{student.ora}</span>
                      </div>
                      <div className="pt-2">
                        <button
                          onClick={() => handleDeleteStudent(student.id)}
                          className="w-full px-4 py-2 bg-red-600 text-white text-sm rounded-md hover:bg-red-700"
                        >
                          Fshi
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Desktop View - Table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Emri
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Mbiemri
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Klasa
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Mësuesja Kujdestare
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ora
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Veprime
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                      Nuk u gjetën nxënës
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => (
                    <tr key={student.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {student.emri}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {student.mbiemri}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {student.klasa}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {student.zyrhaKujdestare}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {student.ora}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <button
                          onClick={() => handleDeleteStudent(student.id)}
                          className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700"
                        >
                          Fshi
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Shto Nxënës të Ri</h2>
              <form onSubmit={handleAddStudent} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Emri
                  </label>
                  <input
                    type="text"
                    required
                    value={newStudent.emri}
                    onChange={(e) => setNewStudent({ ...newStudent, emri: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mbiemri
                  </label>
                  <input
                    type="text"
                    required
                    value={newStudent.mbiemri}
                    onChange={(e) => setNewStudent({ ...newStudent, mbiemri: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Klasa
                  </label>
                  <input
                    type="text"
                    required
                    value={newStudent.klasa}
                    onChange={(e) => setNewStudent({ ...newStudent, klasa: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mësuesja Kujdestare
                  </label>
                  <input
                    type="text"
                    required
                    value={newStudent.zyrhaKujdestare}
                    onChange={(e) => setNewStudent({ ...newStudent, zyrhaKujdestare: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Ora
                  </label>
                  <input
                    type="text"
                    required
                    value={newStudent.ora}
                    onChange={(e) => setNewStudent({ ...newStudent, ora: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    Shto
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
                  >
                    Anulo
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
