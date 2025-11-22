'use client';

import { useState, useEffect } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { Quote, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

interface QuoteData {
    content: string;
}

const FALLBACK_QUOTE: QuoteData = {
    content: 'The only way to do great work is to love what you do.',
};

export function QuoteWidget() {
    const [quote, setQuote] = useState<QuoteData>(FALLBACK_QUOTE);
    const [loading, setLoading] = useState(false);
    const [allQuotes, setAllQuotes] = useState<string[]>([]);
    const [key, setKey] = useState(0); // Key for animation trigger

    // Load quotes from file on mount
    useEffect(() => {
        const loadQuotes = async () => {
            try {
                const response = await fetch('/quotes.txt');
                const text = await response.text();
                // Parse quotes - each line is a quote wrapped in double quotes
                const quotes = text
                    .split('\n')
                    .map(line => line.trim())
                    .filter(line => line.length > 0)
                    .map(line => line.replace(/^"|"$/g, '')); // Remove surrounding quotes

                setAllQuotes(quotes);
                if (quotes.length > 0) {
                    setQuote({ content: quotes[Math.floor(Math.random() * quotes.length)] });
                }
            } catch (error) {
                console.error('Failed to load quotes:', error);
                setQuote(FALLBACK_QUOTE);
            }
        };
        loadQuotes();
    }, []);

    const getRandomQuote = () => {
        if (allQuotes.length > 0) {
            setLoading(true);
            // Simulate a brief loading state for better UX
            setTimeout(() => {
                const randomIndex = Math.floor(Math.random() * allQuotes.length);
                setQuote({ content: allQuotes[randomIndex] });
                setKey(prev => prev + 1); // Trigger animation
                setLoading(false);
            }, 300);
        }
    };

    return (
        <GlassCard className="flex flex-col justify-between h-full col-span-1 lg:col-span-2">
            <div className="flex items-start gap-4 mb-4 flex-1">
                <Quote className="w-10 h-10 text-teal-400 flex-shrink-0 mt-1" />
                <div className="flex-1 flex items-center min-h-0">
                    <AnimatePresence mode="wait">
                        <motion.p
                            key={key}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            className="text-2xl font-semibold italic text-slate-100 leading-relaxed"
                        >
                            {loading ? 'Loading inspiration...' : `"${quote.content}"`}
                        </motion.p>
                    </AnimatePresence>
                </div>
            </div>
            <Button
                variant="ghost"
                size="sm"
                onClick={getRandomQuote}
                disabled={loading || allQuotes.length === 0}
                className="self-end"
            >
                <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                New Quote
            </Button>
        </GlassCard>
    );
}
