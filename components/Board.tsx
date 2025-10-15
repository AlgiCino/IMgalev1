'use client';

import { DragDropContext, Draggable, Droppable } from '@hello-pangea/dnd';
import { useEffect, useState } from 'react';
import type { Project } from '@/data/projects';
import NoteCard from './NoteCard';

export type BoardNote = {
  projectId: string;
  note?: string;
  tags?: string[];
  createdAt: string;
};

export default function Board() {
  const [notes, setNotes] = useState<BoardNote[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [showAI, setShowAI] = useState(false);
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');

  // Load projects from data/projects.ts
  useEffect(() => {
    import('@/data/projects').then((m) => {
      setProjects(m.PROJECTS);
    });
  }, []);

  // Load notes from localStorage
  const loadNotes = () => {
    const stored = localStorage.getItem('boardNotes');
    if (stored) {
      try {
        setNotes(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse board notes:', e);
      }
    }
  };

  useEffect(() => {
    loadNotes();
    const handler = () => loadNotes();
    window.addEventListener('boardUpdated', handler);
    return () => window.removeEventListener('boardUpdated', handler);
  }, []);

  const onDragEnd = (result: any) => {
    if (!result.destination) return;
    const reordered = Array.from(notes);
    const [removed] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, removed);
    setNotes(reordered);
    localStorage.setItem('boardNotes', JSON.stringify(reordered));
  };

  const getProjectById = (id: string) => projects.find((p) => p.id === id);

  const handleAI = async () => {
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: aiQuery }),
      });
      const data = await res.json();
      setAiResponse(data?.response ?? 'No response');
    } catch (e) {
      console.error(e);
      setAiResponse('Error');
    }
  };

  return (
    <div className="relative min-h-screen bg-white/20 backdrop-blur-md p-8">
      <h1 className="text-3xl font-bold mb-6 text-white">Property Board</h1>
      <button
        onClick={() => setShowAI(true)}
        className="absolute top-4 right-4 bg-brand-gold text-white px-4 py-2 rounded"
      >
        AI Assistant
      </button>
      {showAI && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h2 className="text-xl font-semibold mb-4">AI Assistant</h2>
            <textarea
              className="w-full h-32 p-2 border rounded mb-4"
              placeholder="Ask something…"
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
            />
            <button
              onClick={handleAI}
              className="bg-brand-gold text-white px-4 py-2 rounded mr-2"
            >
              Submit
            </button>
            <button
              onClick={() => setShowAI(false)}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Close
            </button>
            {aiResponse && (
              <div className="mt-4 p-2 bg-gray-100 rounded">
                <p>{aiResponse}</p>
              </div>
            )}
          </div>
        </div>
      )}
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="board" direction="horizontal">
            {(provided: any) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="flex flex-wrap gap-4"
            >
              {notes.map((note, index) => {
              const project = getProjectById(note.projectId);
              if (!project) return null;
              return (
                <Draggable key={note.projectId} draggableId={note.projectId} index={index}>
                {(provided: any, snapshot: any) => (
                  <div
                  ref={provided.innerRef}
                  {...provided.draggableProps}
                  {...provided.dragHandleProps}
                  className="w-64"
                  >
                  <NoteCard note={note} project={project} />
                  </div>
                )}
                </Draggable>
              );
              })}
              {provided.placeholder}
            </div>
            )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}
