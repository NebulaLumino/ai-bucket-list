"use client";
import { useState } from "react";

export default function BucketListPage() {
  const [age, setAge] = useState("");
  const [history, setHistory] = useState("");
  const [interests, setInterests] = useState("");
  const [timeline, setTimeline] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are a travel bucket list curator and milestone planner. Generate a ranked, personalized travel bucket list.

- Traveler's Age / Age Group: ${age}
- Countries/Regions Already Visited: ${history}
- Interests & Passions: ${interests}
- Planning Timeline: ${timeline}

Provide a comprehensive bucket list plan covering:
1. Tier 1 — The Absolute Must-Sees (Top 5): Once-in-a-lifetime destinations that align with their interests, ranked by priority
2. Tier 2 — Life-Changing Experiences (Top 10): Transformative travel experiences, cultural immersion, natural wonders
3. Tier 3 — Under-the-Radar Gems (Top 10): Extraordinary destinations that fly under the radar but deliver unforgettable experiences
4. Milestone Planning — When to visit each Tier 1 destination based on the timeline:
   - Next 1-2 years
   - 3-5 years
   - 5-10 years
   - Once-in-a-lifetime (long-term goals)
5. Why Each Destination — One compelling reason per Tier 1 destination that makes it irreplaceable
6. Cost Estimate — Rough cost for each Tier 1 destination (flights + accommodation + activities)
7. Season Matters — Best time of life to visit each Tier 1 destination (some places are harder at certain ages)
8. Travel History Gaps — Destinations that would best complement what they've already seen
9. Bucket List Categories — Organize their list by: Adventure, Culture, Nature, Food, Historical, Off-Grid, Luxury
10. The Alternate List — If one bucket list destination becomes impossible, what should replace it?

Format as a ranked, inspiring markdown list with specific destination names, why it matters, and when to go.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "An error occurred.");
    } catch {
      setOutput("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(255, 70%, 60%)" }}>
            Travel Bucket List Builder
          </h1>
          <p className="text-gray-400">Get a personalized, ranked bucket list with a multi-year milestone plan</p>
        </div>

        <form onSubmit={handleGenerate} className="bg-gray-800 rounded-2xl p-6 space-y-4 shadow-xl mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Your Age / Age Group</label>
              <input value={age} onChange={e => setAge(e.target.value)} placeholder="e.g. 28, mid-30s, approaching 50" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Planning Timeline</label>
              <select value={timeline} onChange={e => setTimeline(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-400 transition">
                <option value="">Select timeline</option>
                <option value="Next 12 months">Next 12 months</option>
                <option value="1-3 years">1-3 years</option>
                <option value="3-5 years">3-5 years</option>
                <option value="5-10 years">5-10 years</option>
                <option value="10-20 years">10-20 years</option>
                <option value="Lifetime plan">Lifetime plan</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1">Countries / Regions Already Visited</label>
            <input value={history} onChange={e => setHistory(e.target.value)} required placeholder="e.g. Japan, Italy, Thailand, USA — or say 'first major trip'" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition" />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1">Your Travel Interests</label>
            <input value={interests} onChange={e => setInterests(e.target.value)} required placeholder="e.g. ancient ruins, wildlife safaris, hiking, food, dive sites, remote islands" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition" />
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(255, 70%, 60%)" }}>
            {loading ? "Building Your Bucket List..." : "Build My Bucket List"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold mb-4" style={{ color: "hsl(255, 70%, 60%)" }}>Your Travel Bucket List</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
