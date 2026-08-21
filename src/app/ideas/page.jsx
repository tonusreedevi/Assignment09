"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, Button } from "@heroui/react";

// Accept userId as a prop
const IdeasPage = ({ userId }) => { 
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchIdeas = async () => {
      try {
        // Determine which API endpoint to hit
        let url = 'http://localhost:5000/idea';
        if (userId) {
          url = `http://localhost:5000/my-ideas?userId=${userId}`;
        }

        const res = await fetch(url);
        
        if (!res.ok) {
          throw new Error('Failed to fetch ideas');
        }
        
        const data = await res.json();
        setIdeas(data);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching ideas:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchIdeas();
  }, [userId]); // Re-run if userId changes

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#FAF9F6]">
        <div className="text-xl text-slate-600">Loading ideas...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#FAF9F6]">
        <div className="text-xl text-red-600">Error: {error}</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF9F6] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Page Header */}
        <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.18em] text-slate-500">
              Startup Platform
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              {userId ? "My Ideas" : "All Ideas"}
            </h1>
            <p className="mt-3 text-base leading-7 text-slate-600">
              {userId ? "Manage your submitted startup ideas" : "Discover innovative startup ideas from the community"}
            </p>
          </div>
          <Link href="/add-idea">
            <Button className="bg-[#0B3D6F] text-white px-6 py-2 rounded-xl hover:bg-[#092F55]">
              Share Your Idea
            </Button>
          </Link>
        </div>

        {/* Ideas Grid - 3 columns */}
        {ideas.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
            <p className="text-slate-500 text-lg">No ideas found</p>
            <p className="text-slate-400">
              {userId ? "You haven't shared any ideas yet." : "Be the first to share your startup idea!"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ideas.map((idea) => (
              <Card 
                key={idea._id} 
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Image Section */}
                <div className="relative w-full bg-slate-100" style={{ height: '200px' }}>
                  {idea.imageUrl ? (
                    <div className="relative w-full h-full">
                      <Image
                        className="object-cover"
                        alt={idea.ideaTitle || 'Idea image'}
                        src={idea.imageUrl}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
                      <div className="text-center">
                        <svg 
                          className="mx-auto h-12 w-12 text-slate-300" 
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke="currentColor"
                        >
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={1.5} 
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" 
                          />
                        </svg>
                        <p className="mt-1 text-xs text-slate-400">No image</p>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-start justify-between">
                    <h3 className="text-lg font-semibold text-slate-900 line-clamp-1">
                      {idea.ideaTitle}
                    </h3>
                    <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full whitespace-nowrap ml-2">
                      {idea.category}
                    </span>
                  </div>
                  
                  <p className="text-sm text-slate-600 line-clamp-2">
                    {idea.shortDescription}
                  </p>
                  
                  {idea.estimatedBudget && (
                    <p className="text-sm font-medium text-green-600">
                      Budget: ${Number(idea.estimatedBudget).toLocaleString()}
                    </p>
                  )}
                  
                  {idea.tags && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {idea.tags.split(',').slice(0, 3).map((tag, index) => (
                        <span 
                          key={index}
                          className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded-full"
                        >
                          {tag.trim()}
                        </span>
                      ))}
                      {idea.tags.split(',').length > 3 && (
                        <span className="text-xs text-slate-500">+{idea.tags.split(',').length - 3}</span>
                      )}
                    </div>
                  )}
                  
                  <div className="pt-3 flex items-center justify-between border-t border-slate-100">
                    <span className="text-xs text-slate-400">
                      {idea.createdAt && new Date(idea.createdAt).toLocaleDateString()}
                    </span>
                    <Link href={`/ideas/${idea._id}`}>
                      <Button 
                        size="sm"
                        className="bg-[#0B3D6F] text-white px-4 py-1.5 rounded-xl hover:bg-[#092F55] text-sm"
                      >
                        View Details →
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default IdeasPage;