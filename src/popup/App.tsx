import { useState, useEffect } from 'react'
import { Settings2, Copy, Sparkles, Loader2, AlertTriangle, Check } from 'lucide-react'

export default function App() {
  const [jobDetails, setJobDetails] = useState<{ title: string; description: string } | null>(null)
  const [isDetecting, setIsDetecting] = useState(false)
  const [proposal, setProposal] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [isOnUpwork, setIsOnUpwork] = useState(false)

  useEffect(() => {
    checkCurrentTab()
  }, [])

  const checkCurrentTab = async () => {
    setIsDetecting(true)
    setError('')
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true })
    const tab = tabs[0]
    
    if (tab?.url?.includes('upwork.com')) {
      setIsOnUpwork(true)
      if (tab.id) {
        extractDetails(tab.id)
      } else {
        setIsDetecting(false)
      }
    } else {
      setIsOnUpwork(false)
      setIsDetecting(false)
    }
  }

  const extractDetails = (tabId: number) => {
    chrome.tabs.sendMessage(tabId, { type: 'EXTRACT_JOB_DETAILS' }, (response) => {
      setIsDetecting(false)
      
      if (chrome.runtime.lastError) {
        console.error('Error sending message:', chrome.runtime.lastError)
        // If it's a "Could not establish connection" error, the content script might not be injected
        setError('Could not connect to the page. Please refresh Upwork and try again.')
        return
      }

      if (response) {
        if (!response.title || !response.description) {
          setError('Could not find job details on this page. Make sure you are on a job description page.')
        }
        setJobDetails(response)
      } else {
        setError('Failed to extract job details.')
      }
    })
  }

  const handleGenerate = async () => {
    if (!jobDetails) return

    setLoading(true)
    setError('')
    setProposal('')

    try {
      const response = await chrome.runtime.sendMessage({
        type: 'GENERATE_PROPOSAL',
        payload: jobDetails
      })

      if (response.success) {
        setProposal(response.proposal)
      } else {
        setError(response.error || 'Failed to generate proposal')
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(proposal)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const openOptions = () => {
    chrome.runtime.openOptionsPage()
  }

  if (!isOnUpwork) {
    return (
      <div className="w-80 p-6 bg-white flex flex-col items-center text-center gap-4">
        <div className="bg-orange-100 p-3 rounded-full text-orange-600">
          <AlertTriangle size={32} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Not on Upwork</h2>
          <p className="text-gray-600 mt-2">Please navigate to an Upwork job description page to generate a proposal.</p>
        </div>
        <button 
          onClick={() => window.open('https://www.upwork.com/nx/find-work/', '_blank')}
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Go to Upwork
        </button>
      </div>
    )
  }

  return (
    <div className="w-[400px] bg-gray-50 flex flex-col max-h-[600px] font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg text-white">
            <Sparkles size={20} />
          </div>
          <h1 className="font-bold text-gray-900">Upwork Proposal</h1>
        </div>
        <button 
          onClick={openOptions}
          className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
          title="Settings"
        >
          <Settings2 size={20} />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Job Info Card */}
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Target Job</h3>
          <div className="min-h-[1.5rem] flex flex-col gap-2">
            {isDetecting ? (
              <div className="flex items-center gap-2 text-gray-500 text-sm italic">
                <Loader2 size={14} className="animate-spin text-blue-500" />
                Detecting job details...
              </div>
            ) : (
              <>
                <p className={cn(
                  "font-medium leading-tight",
                  jobDetails?.title ? "text-gray-900" : "text-gray-400 italic text-sm"
                )}>
                  {jobDetails?.title || 'No job title detected'}
                </p>
                {!jobDetails?.title && (
                   <button 
                    onClick={() => checkCurrentTab()}
                    className="text-xs text-blue-600 hover:underline flex items-center gap-1 w-fit"
                  >
                    Retry detection
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleGenerate}
          disabled={loading || !jobDetails?.description}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-md active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Generate Proposal
            </>
          )}
        </button>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 p-4 rounded-xl text-red-700 text-sm flex gap-3">
            <AlertTriangle size={20} className="shrink-0 text-red-500" />
            <p>{error}</p>
          </div>
        )}

        {/* Result Area */}
        {proposal && (
          <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-sm font-semibold text-gray-700">Generated Proposal</h3>
              <button 
                onClick={handleCopy}
                className={cn(
                  "flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-md transition-all",
                  copied ? "bg-green-100 text-green-700" : "text-blue-600 hover:bg-blue-50"
                )}
              >
                {copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy</>}
              </button>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-inner min-h-[150px] whitespace-pre-wrap text-sm text-gray-800 leading-relaxed max-h-[300px] overflow-y-auto">
              {proposal}
            </div>
          </div>
        )}
      </main>

      <footer className="p-3 border-t border-gray-100 bg-gray-50 text-center">
        <p className="text-[10px] text-gray-400">
          Make sure your API keys are configured in settings.
        </p>
      </footer>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ')
}
