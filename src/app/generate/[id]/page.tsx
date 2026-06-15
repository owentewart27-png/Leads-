'use client'
import { useEffect, useState, useRef } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Lead } from '@/types'
import RatingStars from '@/components/RatingStars'

export default function GenerateWebsite() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [lead, setLead] = useState<Lead | null>(null)
  const [html, setHtml] = useState<string | null>(null)
  const [generating, setGenerating] = useState(false)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)
  const [downloaded, setDownloaded] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    fetch(`/api/leads/${id}`)
      .then(r => r.json())
      .then(d => {
        if (d.error) { router.push('/leads'); return }
        setLead(d)
        if (d.generatedWebsite) {
          setHtml(d.generatedWebsite)
        }
        setLoading(false)
      })
  }, [id, router])

  async function generate() {
    if (!lead) return
    setGenerating(true)

    try {
      const res = await fetch('/api/generate-website', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadId: lead.id }),
      })
      const data = await res.json()
      if (data.html) {
        setHtml(data.html)
        setLead(prev => prev ? { ...prev, status: 'generated' } : prev)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setGenerating(false)
    }
  }

  async function copyHtml() {
    if (!html) return
    await navigator.clipboard.writeText(html)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function downloadHtml() {
    if (!html || !lead) return
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${lead.name.replace(/[^a-z0-9]/gi, '-').toLowerCase()}-website.html`
    a.click()
    URL.revokeObjectURL(url)
    setDownloaded(true)
    setTimeout(() => setDownloaded(false), 2000)
  }

  useEffect(() => {
    if (html && iframeRef.current) {
      const doc = iframeRef.current.contentDocument
      if (doc) {
        doc.open()
        doc.write(html)
        doc.close()
      }
    }
  }, [html])

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center h-96">
        <div className="text-gray-500 animate-spin text-3xl">◌</div>
      </div>
    )
  }

  if (!lead) return null

  return (
    <div className="h-screen flex flex-col">
      {/* Top Bar */}
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-4">
          <Link href={`/leads/${lead.id}`} className="text-gray-400 hover:text-white transition-colors text-sm">
            ← {lead.name}
          </Link>
          <div className="w-px h-4 bg-gray-700" />
          <div>
            <div className="text-white font-semibold text-sm">{lead.name}</div>
            <div className="text-gray-500 text-xs flex items-center gap-1.5">
              <span>{lead.category}</span>
              <span>·</span>
              <RatingStars rating={lead.rating} />
              <span className="text-amber-400">{lead.rating}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {html && (
            <>
              <button
                onClick={copyHtml}
                className="text-gray-400 hover:text-white text-sm px-3 py-1.5 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
              >
                {copied ? '✓ Copied!' : '⎘ Copy HTML'}
              </button>
              <button
                onClick={downloadHtml}
                className="text-gray-400 hover:text-white text-sm px-3 py-1.5 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
              >
                {downloaded ? '✓ Downloaded!' : '⬇ Download'}
              </button>
            </>
          )}
          <button
            onClick={generate}
            disabled={generating}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm px-5 py-2 rounded-xl font-semibold transition-colors shadow-lg shadow-indigo-500/20 flex items-center gap-2"
          >
            {generating ? (
              <>
                <span className="animate-spin text-base">◌</span>
                Generating...
              </>
            ) : html ? (
              '↺ Regenerate'
            ) : (
              '⚡ Generate Website'
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex overflow-hidden">
        {!html ? (
          <div className="flex-1 flex items-center justify-center bg-gray-950">
            <div className="text-center max-w-md">
              <div className="text-6xl mb-6">⚡</div>
              <h2 className="text-white text-2xl font-bold mb-3">Generate a Website</h2>
              <p className="text-gray-400 mb-2 leading-relaxed">
                Create a professional, mobile-responsive website for <strong className="text-white">{lead.name}</strong> in seconds.
              </p>
              <p className="text-gray-500 text-sm mb-8">
                The site will include a hero section, about page, services, testimonials, and contact form — all pre-filled with this business's info.
              </p>

              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 mb-6 text-left">
                <div className="text-gray-400 text-xs uppercase tracking-wider mb-3">Business Details</div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-500 w-20">Name</span>
                    <span className="text-white">{lead.name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-500 w-20">Category</span>
                    <span className="text-white">{lead.category}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-500 w-20">Location</span>
                    <span className="text-white">{lead.city}, {lead.state}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-500 w-20">Rating</span>
                    <span className="text-amber-400">{lead.rating}★</span>
                    <span className="text-gray-500">({lead.reviewCount} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-500 w-20">Website</span>
                    <span className={lead.hasWebsite ? 'text-gray-400' : 'text-red-400'}>
                      {lead.hasWebsite ? '✓ Has website' : '❌ No website'}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={generate}
                disabled={generating}
                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white py-4 rounded-2xl font-bold text-lg transition-colors shadow-xl shadow-indigo-500/20"
              >
                {generating ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="animate-spin">◌</span> Generating Website...
                  </span>
                ) : (
                  '⚡ Generate Website Now'
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col bg-gray-950">
            <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800 flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="text-gray-500 text-xs bg-gray-800 px-3 py-1 rounded-lg">
                {lead.name} — Generated Website Preview
              </div>
              <div className="text-green-400 text-xs font-medium">✓ Generated</div>
            </div>
            <iframe
              ref={iframeRef}
              className="flex-1 w-full border-0"
              title="Generated Website Preview"
              sandbox="allow-same-origin allow-scripts allow-forms"
            />
          </div>
        )}
      </div>
    </div>
  )
}
