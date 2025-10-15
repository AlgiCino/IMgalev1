'use client';
import React from 'react';

export type FiltersState = {
  developer: string;
  type: string;
  rooms: string;
  status: string;
};

export default function Filters({
  state,
  setState,
}: {
  state: FiltersState;
  setState: (s: FiltersState) => void;
}) {
  const set = (k: keyof FiltersState) => (e: React.ChangeEvent<HTMLSelectElement>) =>
    setState({ ...state, [k]: e.target.value });

  const resetFilters = () =>
    setState({
      developer: 'All',
      type: 'All',
      rooms: 'All',
      status: 'All',
    });

  return (
    <div className="glass rounded-2xl p-4 md:p-5 flex flex-wrap gap-3 items-center justify-between">
      <select
        className="bg-transparent border border-white/10 rounded-lg px-3 py-2 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-white/20"
        value={state.developer}
        onChange={set('developer')}
      >
        <option value="All">All Developers</option>
        <option value="Emaar">Emaar</option>
        <option value="DAMAC">DAMAC</option>
        <option value="Nakheel">Nakheel</option>
        <option value="Sobha">Sobha</option>
      </select>
      <select
        className="bg-transparent border border-white/10 rounded-lg px-3 py-2 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-white/20"
        value={state.type}
        onChange={set('type')}
      >
        <option value="All">All Types</option>
        <option value="Apartment">Apartment</option>
        <option value="Villa">Villa</option>
        <option value="Townhouse">Townhouse</option>
        <option value="Penthouse">Penthouse</option>
      </select>
      <select
        className="bg-transparent border border-white/10 rounded-lg px-3 py-2 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-white/20"
        value={state.rooms}
        onChange={set('rooms')}
      >
        <option value="All">Bedrooms</option>
        <option value="1BR">1 BR</option>
        <option value="2BR">2 BR</option>
        <option value="3BR">3 BR</option>
        <option value="4BR+">4 BR+</option>
      </select>
      <select
        className="bg-transparent border border-white/10 rounded-lg px-3 py-2 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-white/20"
        value={state.status}
        onChange={set('status')}
      >
        <option value="All">Any Status</option>
        <option value="For Sale">For Sale</option>
        <option value="Off Plan">Off Plan</option>
        <option value="Sold">Sold</option>
      </select>

      <button
        onClick={resetFilters}
        className="btn-ghost text-xs md:text-sm px-4 py-2 rounded-full hover:bg-white/15 transition"
      >
        Reset Filters
      </button>
    </div>
  );
}
