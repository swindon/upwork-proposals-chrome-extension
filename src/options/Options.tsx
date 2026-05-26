import { useState, useEffect } from 'react'
import { PROVIDERS, MODELS, DEFAULT_SETTINGS } from '../lib/constants'
import type { Settings, ProviderId } from '../lib/constants'
import { getSettings, saveSettings } from '../lib/storage'
import { Save, CheckCircle, AlertCircle, Key, Cpu, MessageSquare } from 'lucide-react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export default function Options() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS)
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle')

  useEffect(() => {
    getSettings().then(setSettings)
  }, [])

  const handleSave = async () => {
    setStatus('saving')
    await saveSettings(settings)
    setStatus('saved')
    setTimeout(() => setStatus('idle'), 2000)
  }

  const updateSetting = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="bg-white shadow-sm rounded-xl p-8 border border-gray-200">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Extension Settings</h1>
              <p className="mt-2 text-gray-600">Configure your AI providers and personalization details.</p>
            </div>
            <button
              onClick={handleSave}
              disabled={status === 'saving'}
              className={cn(
                "flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all",
                status === 'saved' 
                  ? "bg-green-100 text-green-700 border border-green-200"
                  : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm active:scale-95 disabled:opacity-50"
              )}
            >
              {status === 'saving' ? 'Saving...' : status === 'saved' ? (
                <>
                  <CheckCircle size={18} />
                  Saved!
                </>
              ) : (
                <>
                  <Save size={18} />
                  Save Changes
                </>
              )}
            </button>
          </div>

          <div className="space-y-8">
            {/* AI Provider Section */}
            <section>
              <div className="flex items-center gap-2 mb-4 text-gray-900 font-semibold">
                <Cpu size={20} className="text-blue-600" />
                <h2>AI Provider & Model</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gray-50 rounded-xl border border-gray-100">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Preferred Provider</label>
                  <select
                    value={settings.provider}
                    onChange={(e) => updateSetting('provider', e.target.value as ProviderId)}
                    className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  >
                    {PROVIDERS.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Model Selection</label>
                  <select
                    value={
                      settings.provider === 'openai' ? settings.openaiModel :
                      settings.provider === 'gemini' ? settings.geminiModel :
                      settings.claudeModel
                    }
                    onChange={(e) => {
                      const key = `${settings.provider}Model` as keyof Settings;
                      updateSetting(key, e.target.value);
                    }}
                    className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  >
                    {MODELS[settings.provider].map(m => (
                      <option key={m.id} value={m.id}>{m.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            {/* API Keys Section */}
            <section>
              <div className="flex items-center gap-2 mb-4 text-gray-900 font-semibold">
                <Key size={20} className="text-blue-600" />
                <h2>API Credentials</h2>
              </div>
              <div className="space-y-4 p-6 bg-gray-50 rounded-xl border border-gray-100">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">OpenAI API Key</label>
                  <input
                    type="password"
                    value={settings.openaiApiKey}
                    onChange={(e) => updateSetting('openaiApiKey', e.target.value)}
                    placeholder="sk-..."
                    className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none font-mono text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Gemini API Key</label>
                  <input
                    type="password"
                    value={settings.geminiApiKey}
                    onChange={(e) => updateSetting('geminiApiKey', e.target.value)}
                    placeholder="Enter your Google AI key"
                    className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none font-mono text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Anthropic API Key</label>
                  <input
                    type="password"
                    value={settings.claudeApiKey}
                    onChange={(e) => updateSetting('claudeApiKey', e.target.value)}
                    placeholder="sk-ant-..."
                    className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none font-mono text-sm"
                  />
                </div>
              </div>
            </section>

            {/* System Prompt Section */}
            <section>
              <div className="flex items-center gap-2 mb-4 text-gray-900 font-semibold">
                <MessageSquare size={20} className="text-blue-600" />
                <h2>System Prompt & Personalization</h2>
              </div>
              <div className="space-y-2 p-6 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-sm text-gray-600 mb-2">
                  Define your persona, skills, and instructions for the AI. Use placeholders like [Name] or [Skills] to help you organize your context.
                </p>
                <textarea
                  value={settings.systemPrompt}
                  onChange={(e) => updateSetting('systemPrompt', e.target.value)}
                  rows={12}
                  className="w-full rounded-lg border-gray-300 border p-4 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none text-sm font-sans resize-none"
                  placeholder="You are an expert freelancer..."
                />
              </div>
            </section>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-100">
            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg text-blue-800 text-sm">
              <AlertCircle size={20} className="shrink-0" />
              <p>
                <strong>Security Note:</strong> Your API keys are stored locally in your browser's encrypted storage. They are never sent to our servers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
