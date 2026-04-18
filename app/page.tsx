'use client';
import { useState } from 'react';

export default function Home() {
const [SiteContext, setSiteContext] = useState('');
const [ProgramRequirements, setProgramRequirements] = useState('');
const [AestheticDirection, setAestheticDirection] = useState('');
const [ClimateZone, setClimateZone] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ site_context, program_requirements, aesthetic_direction, climate_zone }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || 'No response');
    } catch(e: any) { setOutput('Error: ' + e.message); }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">Architecture Concept Designer</h1>
          <p className="text-gray-400 mb-8">Generate architectural concepts with spatial organization.</p>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div><label className="block text-sm text-gray-400 mb-1">Site Context</label><input value={SiteContext} onChange={e=>setSiteContext(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter site context..." /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Program Requirements</label><input value={ProgramRequirements} onChange={e=>setProgramRequirements(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter program requirements..." /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Aesthetic Direction</label><input value={AestheticDirection} onChange={e=>setAestheticDirection(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter aesthetic direction..." /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Climate Zone</label><input value={ClimateZone} onChange={e=>setClimateZone(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter climate zone..." /></div>
            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-white disabled:opacity-50 transition-opacity"
              style={backgroundColor: 'hsl(185,60%,55%)'}>
              {loading ? 'Generating...' : 'Generate'}
            </button>
          </form>
          {output && (
            <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg">
              <pre className="whitespace-pre-wrap text-sm text-gray-200">{output}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}