
'use client';
import { X } from 'lucide-react';
import { useEffect, useState, type ChangeEvent } from 'react';
import type { Project } from '../data/projects';

export interface BoardNote {
  projectId: string;
  note?: string;
  tags?: string[];
  createdAt: string;
}

interface NoteCardProps {
  note: BoardNote;
  project: Project;
}

export default function NoteCard({ note, project }: NoteCardProps) {
  const [text, setText] = useState(note.note ?? '');
  const [tags, setTags] = useState<string[]>(note.tags ?? []);

  // Persist changes to localStorage
  useEffect(() => {
    const stored = localStorage.getItem('boardNotes');
    if (!stored) return;
    try {
      const notes: BoardNote[] = JSON.parse(stored);
      const idx = notes.findIndex((n) => n.projectId === note.projectId);
      if (idx !== -1) {
        notes[idx] = { ...notes[idx], note: text, tags };
        localStorage.setItem('boardNotes', JSON.stringify(notes));
        window.dispatchEvent(new CustomEvent('boardUpdated'));
      }
    } catch (e) {
      console.error('Failed to update board note', e);
    }
  }, [text, tags, note.projectId]);

  const handleTagChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    const arr = val.split(',').map((s) => s.trim()).filter(Boolean);
    setTags(arr);
  };

  return (
    <div className="bg-white/70 rounded-xl shadow-lg p-4 w-64">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-semibold text-gray-800">{project.title}</h4>
        <X className="h-4 w-4 text-gray-500" />
      </div>
      <img
        src={project.image || '/images/default-project.svg'}
        alt={project.title}
        className="h-32 w-full object-cover rounded-md mb-2"
      />
      <textarea
        className="w-full h-20 p-2 rounded bg-white/50 text-sm text-gray-700 focus:outline-none"
        placeholder="Add a note…"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <input
        type="text"
        className="w-full p-2 mt-2 rounded bg-white/50 text-sm text-gray-700"
        placeholder="Tags (comma separated)"
        value={tags.join(', ')}
        onChange={handleTagChange}
      />
      <div className="flex flex-wrap gap-1 mt-2">
        {tags.map((t) => (
          <span key={t} className="bg-yellow-200 text-yellow-800 text-xs px-2 py-0.5 rounded">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
