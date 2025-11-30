import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';

export function ObjectiveQuestion({ onClose, onSave }) {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctAnswer, setCorrectAnswer] = useState(0);

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSave = () => {
    const allOptionsFilled = options.every(opt => opt.trim());
    if (question.trim() && allOptionsFilled) {
      onSave({
        type: 'objective',
        question,
        options,
        correctAnswer,
        createdAt: new Date().toLocaleDateString()
      });
      setQuestion('');
      setOptions(['', '', '', '']);
      setCorrectAnswer(0);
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
      <div className="relative bg-gradient-to-br from-slate-800 via-purple-800 to-slate-800 rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] border border-white/20 shadow-2xl overflow-y-auto">
        <div className="flex items-center justify-between mb-6 sticky top-0 bg-slate-800/80 backdrop-blur p-4 -m-4 mb-4">
          <h2 className="text-3xl font-bold text-white">Create Objective Question</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-all duration-200"
          >
            <X size={24} />
          </button>
        </div>

        <div className="space-y-6">
          {/* Question Input */}
          <div>
            <label className="block text-sm font-semibold text-cyan-300 mb-3">
              Question
            </label>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Enter your question here..."
              rows="3"
              className="w-full px-4 py-3 rounded-xl bg-white/10 border border-cyan-400/30 text-white placeholder-white/30 focus:outline-none focus:border-cyan-400/70 focus:bg-white/15 transition-all duration-200 resize-none"
            />
          </div>

          {/* Options */}
          <div>
            <label className="block text-sm font-semibold text-pink-300 mb-4">
              Options
            </label>
            <div className="space-y-3">
              {options.map((option, index) => (
                <div key={index} className="flex items-center gap-3">
                  {/* Radio Button */}
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="correctAnswer"
                      checked={correctAnswer === index}
                      onChange={() => setCorrectAnswer(index)}
                      className="w-4 h-4 cursor-pointer accent-green-500"
                    />
                    <span className="ml-2 text-xs text-green-400 font-semibold">Correct</span>
                  </label>

                  {/* Option Input */}
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    placeholder={`Option ${index + 1}`}
                    className={`flex-1 px-4 py-3 rounded-xl bg-white/10 border text-white placeholder-white/30 focus:outline-none focus:bg-white/15 transition-all duration-200 ${
                      correctAnswer === index
                        ? 'border-green-400/70 focus:border-green-400'
                        : 'border-purple-400/30 focus:border-purple-400/70'
                    }`}
                  />

                  {/* Label */}
                  <span className="px-3 py-3 rounded-xl bg-white/10 text-white/70 font-semibold min-w-fit">
                    {String.fromCharCode(65 + index)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Info Text */}
          <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-400/30">
            <p className="text-sm text-blue-300">
              ℹ️ Select the radio button next to the correct answer option
            </p>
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
              disabled={!question.trim() || !options.every(opt => opt.trim())}
              className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Save Question
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}