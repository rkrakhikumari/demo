import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';

export function SubjectiveQuestion({ onClose, onSave }) {
  const [question, setQuestion] = useState('');
  const [subject, setSubject] = useState('');

  const handleSave = () => {
    if (question.trim() && subject.trim()) {
      onSave({
        type: 'subjective',
        question,
        subject,
        createdAt: new Date().toLocaleDateString()
      });
      setQuestion('');
      setSubject('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-gradient-to-br from-slate-800 via-purple-800 to-slate-800 rounded-3xl p-8 max-w-2xl w-full border border-white/20 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">Create Subjective Question</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-all duration-200"
          >
            <X size={24} />
          </button>
        </div>

        <div className="space-y-6">
          {/* Subject Input */}
          <div>
            <label className="block text-sm font-semibold text-cyan-300 mb-3">
              Subject
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g., Biology, History, Literature"
              className="w-full px-4 py-3 rounded-xl bg-white/10 border border-cyan-400/30 text-white placeholder-white/30 focus:outline-none focus:border-cyan-400/70 focus:bg-white/15 transition-all duration-200"
            />
          </div>

          {/* Question Input */}
          <div>
            <label className="block text-sm font-semibold text-pink-300 mb-3">
              Question
            </label>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Enter your question here..."
              rows="6"
              className="w-full px-4 py-3 rounded-xl bg-white/10 border border-pink-400/30 text-white placeholder-white/30 focus:outline-none focus:border-pink-400/70 focus:bg-white/15 transition-all duration-200 resize-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 rounded-xl bg-white/10 text-white font-semibold hover:bg-white/20 transition-all duration-200 border border-white/20"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!question.trim() || !subject.trim()}
              className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Save Question
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}