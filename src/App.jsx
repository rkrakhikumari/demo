import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { SubjectiveQuestion } from '../src/componenets/SubjectiveQuestion';
import { ObjectiveQuestion } from '../src/componenets/ObjectiveQuestion';


export default function Dashboard() {
  const [questions, setQuestions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showQuestionForm, setShowQuestionForm] = useState(false);
  const [formType, setFormType] = useState(null);

  const handleTypeSelect = (type) => {
    setFormType(type);
    setShowModal(false);
    setShowQuestionForm(true);
  };

  const handleSaveQuestion = (data) => {
    const newQuestion = {
      id: Date.now(),
      ...data
    };
    setQuestions([...questions, newQuestion]);
    setShowQuestionForm(false);
    setFormType(null);
  };

  const deleteQuestion = (id) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-2 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
            Question Dashboard
          </h1>
          <p className="text-xl text-purple-200">Create and manage your questions seamlessly</p>
        </div>

        {/* Add Question Button */}
        <div className="mb-12">
          <button
            onClick={() => setShowModal(true)}
            className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
          >
            <Plus size={24} className="group-hover:rotate-90 transition-transform duration-300" />
            Add Question
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 opacity-0 group-hover:opacity-20 blur transition-opacity duration-300"></div>
          </button>
        </div>

        {/* Questions Grid */}
        {questions.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-block p-8 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 mb-6">
              <Plus size={48} className="text-purple-400 mx-auto" />
            </div>
            <p className="text-2xl text-purple-200 mb-2">No questions yet</p>
            <p className="text-purple-300">Click the button above to create your first question</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {questions.map(question => (
              <div
                key={question.id}
                className="group relative bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:border-purple-400/50"
              >
                {/* Delete Button */}
                <button
                  onClick={() => deleteQuestion(question.id)}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-red-500/20 text-red-300 hover:bg-red-500/40 transition-colors duration-200 opacity-0 group-hover:opacity-100"
                >
                  <X size={18} />
                </button>

                {/* Question Badge */}
                <div className="mb-4 inline-block">
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    question.type === 'objective'
                      ? 'bg-cyan-500/30 text-cyan-300 border border-cyan-400/50'
                      : 'bg-pink-500/30 text-pink-300 border border-pink-400/50'
                  }`}>
                    {question.type.charAt(0).toUpperCase() + question.type.slice(1)}
                  </span>
                </div>

                {/* Question Content */}
                <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
                  {question.question || `${question.type} Question`}
                </h3>
                {question.subject && (
                  <p className="text-sm text-cyan-300 mb-2 font-semibold">Subject: {question.subject}</p>
                )}
                <p className="text-sm text-purple-200 mb-4">Created on {question.createdAt}</p>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button className="flex-1 px-4 py-2 rounded-lg bg-purple-500/30 text-purple-300 hover:bg-purple-500/50 transition-colors duration-200 text-sm font-medium">
                    Edit
                  </button>
                  <button className="flex-1 px-4 py-2 rounded-lg bg-blue-500/30 text-blue-300 hover:bg-blue-500/50 transition-colors duration-200 text-sm font-medium">
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Type Selection Modal */}
      {showModal && !showQuestionForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => {
              setShowModal(false);
              setFormType(null);
            }}
          ></div>

          <div className="relative bg-gradient-to-br from-slate-800 via-purple-800 to-slate-800 rounded-3xl p-8 max-w-md w-full border border-white/20 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-2">Select Question Type</h2>
            <p className="text-purple-200 mb-8">Choose the type of question you want to create</p>

            <div className="space-y-4">
              {/* Objective Option */}
              <button
                onClick={() => handleTypeSelect('objective')}
                className="w-full group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-400/50 hover:border-cyan-300 transition-all duration-300 transform hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative text-left">
                  <h3 className="text-2xl font-bold text-cyan-300 mb-2">Objective</h3>
                  <p className="text-cyan-200">Multiple choice or true/false questions</p>
                </div>
              </button>

              {/* Subjective Option */}
              <button
                onClick={() => handleTypeSelect('subjective')}
                className="w-full group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-pink-400/50 hover:border-pink-300 transition-all duration-300 transform hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative text-left">
                  <h3 className="text-2xl font-bold text-pink-300 mb-2">Subjective</h3>
                  <p className="text-pink-200">Essay or written response questions</p>
                </div>
              </button>
            </div>

            {/* Close Button */}
            <button
              onClick={() => {
                setShowModal(false);
                setFormType(null);
              }}
              className="absolute top-4 right-4 p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-all duration-200"
            >
              <X size={24} />
            </button>
          </div>
        </div>
      )}

      {/* Question Form Modals */}
      {showQuestionForm && formType === 'subjective' && (
        <SubjectiveQuestion
          onClose={() => {
            setShowQuestionForm(false);
            setFormType(null);
          }}
          onSave={handleSaveQuestion}
        />
      )}

      {showQuestionForm && formType === 'objective' && (
        <ObjectiveQuestion
          onClose={() => {
            setShowQuestionForm(false);
            setFormType(null);
          }}
          onSave={handleSaveQuestion}
        />
      )}
    </div>
  );
}