"use client";

import { useState, useRef, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { X, Search } from 'lucide-react';

// Data from user screenshot
const COLORS = [
    { name: 'Blue', hex: '#3B82F6' },
    { name: 'Teal', hex: '#14B8A6' },
    { name: 'Mint', hex: '#6EE7B7' },
    { name: 'Green', hex: '#22C55E' },
    { name: 'Sage', hex: '#84CC16' },
    { name: 'Yellow', hex: '#EAB308' },
    { name: 'Beige', hex: '#E5E5E5' }, // approx
    { name: 'Brown', hex: '#78350F' },
    { name: 'Orange', hex: '#F97316' },
    { name: 'Peach', hex: '#FDBA74' },
    { name: 'Red', hex: '#EF4444' },
    { name: 'Maroon', hex: '#7F1D1D' },
    { name: 'Pink', hex: '#EC4899' },
    { name: 'Purple', hex: '#A855F7' },
    { name: 'Navy', hex: '#1E3A8A' },
    { name: 'Black', hex: '#000000' },
    { name: 'Grey', hex: '#6B7280' },
    { name: 'White', hex: '#FFFFFF', border: true },
];

const COLLECTIONS = [
    'Pastel', 'Vintage', 'Retro', 'Neon', 'Gold', 'Light', 'Dark', 'Warm', 'Cold',
    'Summer', 'Fall', 'Winter', 'Spring', 'Happy', 'Nature', 'Earth', 'Night',
    'Space', 'Rainbow', 'Gradient', 'Sunset', 'Sky', 'Sea', 'Kids', 'Skin',
    'Food', 'Cream', 'Coffee', 'Wedding', 'Christmas', 'Halloween'
];

export default function SearchBar() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const wrapperRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);

    // Sync from URL on mount
    useEffect(() => {
        const q = searchParams.get('q');
        if (q) {
            setSelectedTags(q.split(',').map(tag => tag.trim()).filter(Boolean));
        } else {
            setSelectedTags([]);
        }
    }, [searchParams]);

    // Close dropdown on outside click
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const updateSearch = (newTags: string[]) => {
        setSelectedTags(newTags);
        setQuery(''); // Reset text input

        if (newTags.length > 0) {
            router.push(`/?q=${encodeURIComponent(newTags.join(','))}`);
        } else {
            router.push('/');
        }
    };

    const addTag = (tag: string) => {
        if (!selectedTags.includes(tag)) {
            const newTags = [...selectedTags, tag];
            updateSearch(newTags);
        }
        setIsOpen(false);
        inputRef.current?.focus();
    };

    const removeTag = (tagToRemove: string) => {
        const newTags = selectedTags.filter(tag => tag !== tagToRemove);
        updateSearch(newTags);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && query.trim()) {
            addTag(query.trim());
        }
        if (e.key === 'Backspace' && !query && selectedTags.length > 0) {
            removeTag(selectedTags[selectedTags.length - 1]);
        }
    };

    // Helper to get color for chip
    const getChipColor = (tagName: string) => {
        const color = COLORS.find(c => c.name.toLowerCase() === tagName.toLowerCase());
        return color ? color.hex : null;
    };

    return (
        <div className="relative w-full max-w-2xl" ref={wrapperRef}>
            {/* Input Wrapper */}
            <div
                className="flex flex-wrap items-center gap-2 w-full min-h-[48px] px-2 py-1.5 rounded-full bg-gray-100/50 hover:bg-white focus-within:bg-white border focus-within:border-gray-300 focus-within:shadow-sm border-transparent transition-all cursor-text"
                onClick={() => {
                    inputRef.current?.focus();
                    setIsOpen(true);
                }}
            >
                <Search className="w-5 h-5 text-gray-400 ml-2 shrink-0" />

                {/* Selected Tags Chips */}
                {selectedTags.map(tag => {
                    const chipColor = getChipColor(tag);
                    return (
                        <span key={tag} className="flex items-center gap-1.5 bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium border border-gray-200">
                            {chipColor && (
                                <span
                                    className="w-3 h-3 rounded-full border border-black/5"
                                    style={{ backgroundColor: chipColor }}
                                />
                            )}
                            {tag}
                            <button
                                className="text-gray-400 hover:text-gray-600 ml-1"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    removeTag(tag);
                                }}
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                        </span>
                    );
                })}

                {/* Actual Input */}
                <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onFocus={() => setIsOpen(true)}
                    placeholder={selectedTags.length === 0 ? "Search palettes..." : "Add tag"}
                    className="flex-1 min-w-[80px] h-8 bg-transparent border-none outline-none text-sm text-gray-700 placeholder-gray-400"
                />

                {selectedTags.length > 0 && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            updateSearch([]);
                        }}
                        className="p-1 hover:bg-gray-200 rounded-full mr-2"
                    >
                        <X className="w-4 h-4 text-gray-400" />
                    </button>
                )}
            </div>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="fixed top-14 left-0 right-0 bottom-0 md:absolute md:inset-auto md:top-full md:left-0 md:right-0 mt-0 md:mt-3 bg-white md:rounded-2xl shadow-xl border-t md:border border-gray-100 p-6 z-50 animate-fade-in-up overflow-y-auto">

                    {/* Mobile Close Header */}
                    <div className="flex items-center justify-between md:hidden mb-6 sticky top-0 bg-white pb-2 border-b border-gray-100">
                        <span className="text-lg font-bold text-gray-800">Filter</span>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsOpen(false);
                            }}
                            className="p-2 -mr-2 text-gray-500 bg-gray-100 rounded-full"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Colors Section */}
                    <div className="mb-6">
                        <h3 className="text-sm font-semibold text-gray-800 mb-3">Colors</h3>
                        <div className="flex flex-wrap gap-3">
                            {COLORS.map((color) => (
                                <button
                                    key={color.name}
                                    onClick={() => addTag(color.name)}
                                    className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-100 hover:border-gray-200 hover:bg-gray-50 transition-all group"
                                >
                                    <span
                                        className={`w-4 h-4 rounded-full ${color.border ? 'border border-gray-200' : ''}`}
                                        style={{ backgroundColor: color.hex }}
                                    />
                                    <span className="text-sm text-gray-600 group-hover:text-gray-900">{color.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Collections Section */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-800 mb-3">Collections</h3>
                        <div className="flex flex-wrap gap-2">
                            {COLLECTIONS.map((collection) => (
                                <button
                                    key={collection}
                                    onClick={() => addTag(collection)}
                                    className="px-3 py-1.5 rounded-xl border border-gray-100 text-sm text-gray-600 hover:border-gray-300 hover:text-gray-900 hover:shadow-sm transition-all"
                                >
                                    {collection}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
