"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from "@heroui/react";
import MyIdeaCard from "@/components/MyIdeaCard"; // Import the new card

export default function MyIdeas() {
  // 🔴 IMPORTANT: Replace this with your actual authentication logic
  // Example if using Clerk: const { user } = useUser(); const currentUserId = user?.id;
  // Example if using localStorage: const currentUserId = localStorage.getItem("userId");
  const currentUserId = "USER_ID_GOES_HERE"; 

  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMyIdeas = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/my-ideas?userId=${currentUserId}`);
      if (!res.ok) throw new Error('Failed to fetch ideas');
      const data = await res.json();
      setIdeas(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentUserId && currentUserId !== "USER_ID_GOES_HERE") {
      fetchMyIdeas();
    }
  }, [currentUserId]);

  if (loading) return <div className="flex justify-center min-h-screen bg-[#FAF9F6] pt-10"><div className="text-xl text-slate-600">Loading your ideas...</div></div>;
  if (error) return <div className="flex justify-center min-h-screen bg-[#FAF9F6] pt-10"><div className="text-xl text-red-600">Error: {error}</div></div>;

  return (
    <main className="min-h-screen bg-[#FAF9F6] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Page Header */}
        <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.18em] text-slate-500">Startup Platform</p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">My Ideas</h1>
            <p className="mt-3 text-base leading-7 text-slate-600">Manage your submitted startup ideas</p>
          </div>
          <Link href="/add-idea">
            <Button className="bg-[#0B3D6F] text-white px-6 py-2 rounded-xl hover:bg-[#092F55]">Share Your Idea</Button>
          </Link>
        </div>

        {/* Ideas Grid */}
        {ideas.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
            <p className="text-slate-500 text-lg">No ideas found</p>
            <p className="text-slate-400">You haven't shared any ideas yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ideas.map((idea) => (
              <MyIdeaCard 
                key={idea._id} 
                idea={idea} 
                userId={currentUserId} 
                onIdeaDeleted={fetchMyIdeas}
                onIdeaUpdated={fetchMyIdeas}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}