'use client';

import ReactMarkdown from 'react-markdown';

interface ShowNotesProps {
  content: string;
}

export default function ShowNotes({ content }: ShowNotesProps) {
  return (
    <div className="prose prose-blue max-w-none">
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}