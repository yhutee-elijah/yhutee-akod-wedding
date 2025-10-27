
import Head from 'next/head'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

type Message = { id: string; name: string; message: string; created_at: string }

export default function Home() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [photos, setPhotos] = useState<string[]>([])

  useEffect(() => {
    fetchMessages()
    fetchPhotos()
  }, [])

  async function fetchMessages() {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false })
    if (!error && data) setMessages(data as Message[])
  }

  async function addMessage(e: React.FormEvent) {
    e.preventDefault()
    if (!name || !message) return
    await supabase.from('messages').insert([{ 'name': name, 'message': message }])
    // fetch messages again (we refresh after insert)
    await fetchMessages()
    setName('')
    setMessage('')
  }

  async function fetchPhotos() {
    try {
      const { data } = await supabase.storage.from('photos').list('', { limit: 100 })
      if (data) {
        const urls = await Promise.all(
          data.map(async (file: any) => {
            const { data: urlData } = supabase.storage.from('photos').getPublicUrl(file.name)
            return urlData.publicUrl
          })
        )
        setPhotos(urls)
      }
    } catch (err) {
      console.error('photo fetch', err)
    }
  }

  async function uploadPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const fileName = `${Date.now()}-${file.name}`
    const { error } = await supabase.storage.from('photos').upload(fileName, file)
    if (!error) fetchPhotos()
  }

  return (
    <div className="min-h-screen p-6 max-w-4xl mx-auto bg-cream">
      <Head>
        <title>Yhutee & Akod — Our Wedding</title>
      </Head>

      <header className="text-center mb-8">
        <h1 className="text-5xl font-serif font-semibold text-gold">Yhutee & Akod</h1>
        <p className="text-gray-700 mt-2">Traditional: 11/11/2025 — Church: 15/11/2025</p>
        <p className="text-sm text-gray-500 mt-1">Abiakpo Ikot Essien, Ikot Ekpene &nbsp;•&nbsp; Calamus Encounter Church, TRC hall, Calabar</p>
      </header>

      <section className="mb-8">
        <h2 className="text-2xl font-medium text-gold">Our Story</h2>
        <p className="mt-2 text-gray-700">A short story will be added later. ❤️</p>
      </section>

      <section className="mb-8 grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xl font-medium text-gold">Traditional Wedding</h3>
          <p className="mt-2 text-gray-700">11/11/2025 — Abiakpo Ikot Essien, Ikot Ekpene, Akwa Ibom State</p>
        </div>
        <div>
          <h3 className="text-xl font-medium text-gold">Church Wedding</h3>
          <p className="mt-2 text-gray-700">15/11/2025 — Calamus Encounter Church, TRC hall, Calabar</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-medium text-gold">About the Couple</h2>
        <div className="mt-3 grid md:grid-cols-2 gap-4">
          <div className="p-4 border rounded border-gold bg-white">
            <h4 className="font-semibold">Bride — Yhutee</h4>
            <p className="text-gray-600">About Yhutee will be added later.</p>
          </div>
          <div className="p-4 border rounded border-gold bg-white">
            <h4 className="font-semibold">Groom — Akod</h4>
            <p className="text-gray-600">About Akod will be added later.</p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-medium text-gold">Gallery</h2>
        <p className="text-gray-600 mt-2">6 photos will be added later. Use the upload input to add photos after connecting Supabase.</p>
        <div className="mt-3">
          <input type="file" accept="image/*" onChange={uploadPhoto} />
        </div>
        <div className="grid grid-cols-3 gap-3 mt-4">
          {photos.map((p) => (
            <img key={p} src={p} alt="guest upload" className="w-full h-32 object-cover rounded" />
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-medium text-gold">Gifts</h2>
        <p className="mt-2 text-gray-700">Account details will be added later.</p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-medium text-gold">Guestbook</h2>
        <p className="text-gray-600">Visitors can leave messages. Messages will appear after submission (page reload/refetch).</p>

        <form className="mt-3 flex flex-col gap-2" onSubmit={addMessage}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="p-2 border rounded" />
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Your message" className="p-2 border rounded" />
          <button className="bg-gold text-white p-2 rounded" style={{backgroundColor: '#b8904b', color: 'white'}}>Leave a message</button>
        </form>

        <div className="mt-4 space-y-3">
          {messages.map((m) => (
            <div key={m.id} className="p-3 border rounded bg-white">
              <div className="text-sm text-gray-500">{new Date(m.created_at).toLocaleString()}</div>
              <div className="font-semibold">{m.name}</div>
              <div className="mt-1">{m.message}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-gray-500 mt-8">Made with love — ready to deploy on Vercel.</footer>
    </div>
  )
}
