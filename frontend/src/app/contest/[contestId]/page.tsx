'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Editor from '@monaco-editor/react';

interface Problem {
  id: number;
  title: string;
  description: string;
  inputFormat: string;
  outputFormat: string;
  sampleInput: string;
  sampleOutput: string;
  timeLimit: number;
  memoryLimit: number;
}

interface Contest {
  id: number;
  title: string;
  description: string;
  problems: Problem[];
}

interface LeaderboardEntry {
  rank: number;
  username: string;
  solvedProblems: number;
  lastSubmission: string;
}

interface SubmissionStatus {
  id: number;
  status: string;
  result: string;
  executionTime?: number;
}

export default function ContestPage() {
  const params = useParams();
  const router = useRouter();
  const contestId = params.contestId as string;
  
  const [contest, setContest] = useState<Contest | null>(null);
  const [currentProblem, setCurrentProblem] = useState<Problem | null>(null);
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('JAVA');
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [submissionStatus, setSubmissionStatus] = useState<SubmissionStatus | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('problem');

  useEffect(() => {
    const storedUsername = localStorage.getItem('username');
    if (storedUsername) {
      setUsername(storedUsername);
    }
    
    fetchContest();
    fetchLeaderboard();
    
    // Poll leaderboard every 30 seconds
    const leaderboardInterval = setInterval(fetchLeaderboard, 30000);
    
    return () => {
      clearInterval(leaderboardInterval);
    };
  }, [contestId]);

  useEffect(() => {
    let pollInterval: NodeJS.Timeout;
    
    if (submissionStatus && ['PENDING', 'RUNNING'].includes(submissionStatus.status)) {
      pollInterval = setInterval(() => {
        fetchSubmissionStatus(submissionStatus.id);
      }, 2000);
    }
    
    return () => {
      if (pollInterval) clearInterval(pollInterval);
    };
  }, [submissionStatus]);

  const fetchContest = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/contests/${contestId}`);
      if (response.ok) {
        const contestData = await response.json();
        setContest(contestData);
        if (contestData.problems && contestData.problems.length > 0) {
          setCurrentProblem(contestData.problems[0]);
        }
      }
    } catch (error) {
      console.error('Backend not available, using demo data:', error);
      // Demo mode - use mock contest data
      const mockContest = {
        id: 1,
        title: 'Programming Contest (Demo Mode)',
        description: 'Demo contest with sample problems',
        problems: [
          {
            id: 1,
            title: 'Two Sum',
            description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.',
            inputFormat: 'First line contains n (number of elements)\nSecond line contains n space-separated integers\nThird line contains the target integer',
            outputFormat: 'Two space-separated integers representing the indices (0-based)',
            sampleInput: '4\n2 7 11 15\n9',
            sampleOutput: '0 1',
            timeLimit: 1000,
            memoryLimit: 256
          },
          {
            id: 2,
            title: 'Palindrome Number',
            description: 'Given an integer x, return true if x is palindrome integer.\n\nAn integer is a palindrome when it reads the same backward as forward.\n\nFor example, 121 is a palindrome while 123 is not.',
            inputFormat: 'A single integer x',
            outputFormat: 'true if x is palindrome, false otherwise',
            sampleInput: '121',
            sampleOutput: 'true',
            timeLimit: 1000,
            memoryLimit: 256
          }
        ]
      };
      setContest(mockContest);
      if (mockContest.problems.length > 0) {
        setCurrentProblem(mockContest.problems[0]);
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/contests/${contestId}/leaderboard`);
      if (response.ok) {
        const leaderboardData = await response.json();
        setLeaderboard(leaderboardData);
      }
    } catch (error) {
      console.error('Backend not available, using demo leaderboard:', error);
      // Demo mode - use mock leaderboard
      const mockLeaderboard = [
        { rank: 1, username: 'alice', solvedProblems: 2, lastSubmission: '2024-01-01T12:30:00' },
        { rank: 2, username: 'bob', solvedProblems: 1, lastSubmission: '2024-01-01T12:45:00' },
        { rank: 3, username: username || 'demo', solvedProblems: 0, lastSubmission: '2024-01-01T13:00:00' }
      ];
      setLeaderboard(mockLeaderboard);
    }
  };

  const fetchSubmissionStatus = async (submissionId: number) => {
    try {
      const response = await fetch(`http://localhost:8080/api/submissions/${submissionId}`);
      if (response.ok) {
        const submission = await response.json();
        setSubmissionStatus(submission);
        
        if (!['PENDING', 'RUNNING'].includes(submission.status)) {
          fetchLeaderboard(); // Refresh leaderboard after completion
        }
      }
    } catch (error) {
      console.error('Failed to fetch submission status:', error);
    }
  };

  const handleSubmit = async () => {
    if (!currentProblem || !code.trim() || !username) {
      return;
    }

    setSubmitting(true);
    setSubmissionStatus(null);

    try {
      const response = await fetch('http://localhost:8080/api/submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contestId: parseInt(contestId),
          problemId: currentProblem.id,
          username,
          code,
          language,
        }),
      });

      if (response.ok) {
        const result = await response.json();
        const submissionId = result.submissionId;

        setSubmissionStatus({
          id: submissionId,
          status: 'PENDING',
          result: 'Submission queued for processing...',
        });
      } else {
        setSubmissionStatus({
          id: 0,
          status: 'ERROR',
          result: 'Failed to submit code',
        });
      }
    } catch (error) {
      console.error('Backend not available, using demo submission:', error);
      // Demo mode - simulate submission
      const mockSubmissionId = Math.floor(Math.random() * 1000);

      setSubmissionStatus({
        id: mockSubmissionId,
        status: 'PENDING',
        result: 'Demo mode: Simulating code execution...',
      });

      // Simulate progression through states
      setTimeout(() => {
        setSubmissionStatus({
          id: mockSubmissionId,
          status: 'RUNNING',
          result: 'Demo mode: Code is being executed...',
        });
      }, 1000);

      setTimeout(() => {
        const isSuccess = Math.random() > 0.5;
        setSubmissionStatus({
          id: mockSubmissionId,
          status: isSuccess ? 'ACCEPTED' : 'WRONG_ANSWER',
          result: isSuccess ? 'Demo mode: All test cases passed!' : 'Demo mode: Some test cases failed.',
          executionTime: Math.floor(Math.random() * 500) + 100,
        });
      }, 3000);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem('username');
    router.push('/');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACCEPTED': return 'text-green-600 bg-green-50 border-green-200';
      case 'WRONG_ANSWER': return 'text-red-600 bg-red-50 border-red-200';
      case 'TIME_LIMIT_EXCEEDED': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'RUNTIME_ERROR': return 'text-red-600 bg-red-50 border-red-200';
      case 'COMPILATION_ERROR': return 'text-red-600 bg-red-50 border-red-200';
      case 'PENDING': case 'RUNNING': return 'text-blue-600 bg-blue-50 border-blue-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getDefaultCode = (lang: string) => {
    switch (lang) {
      case 'JAVA':
        return `public class Solution {
    public static void main(String[] args) {
        // Your code here
    }
}`;
      case 'PYTHON':
        return `# Your code here`;
      case 'CPP':
        return `#include <iostream>
using namespace std;

int main() {
    // Your code here
    return 0;
}`;
      default:
        return '';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-900 font-medium">Loading contest...</p>
        </div>
      </div>
    );
  }

  if (!contest) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Contest not found</h1>
          <p className="text-gray-900 font-medium">Please check the contest ID and try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="text-xl font-semibold text-gray-900">{contest.title}</h1>
              <p className="text-sm text-gray-900 font-medium">Welcome, {username}</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-900 font-medium">
                Contest ID: {contestId}
              </div>
              <button
                onClick={handleSignOut}
                className="text-sm text-red-600 hover:text-red-800 font-medium underline"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left panel - Problem and Leaderboard */}
          <div className="lg:col-span-1">
            {/* Tab Navigation */}
            <div className="flex mb-4 border-b">
              <button
                className={`px-4 py-2 font-medium text-sm border-b-2 ${
                  activeTab === 'problem'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-900 hover:text-black'
                }`}
                onClick={() => setActiveTab('problem')}
              >
                Problems
              </button>
              <button
                className={`px-4 py-2 font-medium text-sm border-b-2 ${
                  activeTab === 'leaderboard'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-900 hover:text-black'
                }`}
                onClick={() => setActiveTab('leaderboard')}
              >
                Leaderboard
              </button>
            </div>

            {activeTab === 'problem' && (
              <div className="bg-white rounded-lg shadow p-6">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Select Problem
                  </label>
                  <select
                    value={currentProblem?.id || ''}
                    onChange={(e) => {
                      const problemId = parseInt(e.target.value);
                      const problem = contest.problems.find(p => p.id === problemId);
                      if (problem) {
                        setCurrentProblem(problem);
                        setCode(getDefaultCode(language));
                      }
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    {contest.problems.map((problem) => (
                      <option key={problem.id} value={problem.id}>
                        {problem.title}
                      </option>
                    ))}
                  </select>
                </div>

                {currentProblem && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">{currentProblem.title}</h3>
                    <div className="space-y-4 text-sm">
                      <div>
                        <h4 className="font-medium text-gray-900">Description</h4>
                        <p className="text-gray-800 whitespace-pre-wrap font-medium">{currentProblem.description}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-medium text-gray-900">Input Format</h4>
                        <p className="text-gray-800 whitespace-pre-wrap font-medium">{currentProblem.inputFormat}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-medium text-gray-900">Output Format</h4>
                        <p className="text-gray-800 whitespace-pre-wrap font-medium">{currentProblem.outputFormat}</p>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-medium text-gray-900">Sample Input</h4>
                          <pre className="bg-gray-100 p-2 rounded text-xs border border-gray-300 text-gray-800 font-medium">{currentProblem.sampleInput}</pre>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">Sample Output</h4>
                          <pre className="bg-gray-100 p-2 rounded text-xs border border-gray-300 text-gray-800 font-medium">{currentProblem.sampleOutput}</pre>
                        </div>
                      </div>
                      
                      <div className="text-xs text-gray-800 font-medium">
                        Time Limit: {currentProblem.timeLimit}ms | Memory Limit: {currentProblem.memoryLimit}MB
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'leaderboard' && (
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold mb-4">Leaderboard</h3>
                <div className="space-y-2">
                  {leaderboard.length === 0 ? (
                    <p className="text-gray-900 font-medium text-center py-4">No submissions yet</p>
                  ) : (
                    leaderboard.map((entry) => (
                      <div
                        key={entry.username}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded"
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-sm font-medium text-gray-900">#{entry.rank}</span>
                          <span className="text-sm font-medium">{entry.username}</span>
                        </div>
                        <div className="text-sm text-gray-900 font-medium">
                          {entry.solvedProblems} solved
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right panel - Code Editor */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow">
              <div className="p-4 border-b">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Code Editor</h3>
                  <div className="flex items-center space-x-4">
                    <select
                      value={language}
                      onChange={(e) => {
                        setLanguage(e.target.value);
                        setCode(getDefaultCode(e.target.value));
                      }}
                      className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="JAVA">Java</option>
                      <option value="PYTHON">Python</option>
                      <option value="CPP">C++</option>
                    </select>
                    <button
                      onClick={handleSubmit}
                      disabled={submitting || !currentProblem || !code.trim()}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                    >
                      {submitting ? 'Submitting...' : 'Submit'}
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="h-96">
                <Editor
                  height="100%"
                  language={language === 'CPP' ? 'cpp' : language.toLowerCase()}
                  value={code || getDefaultCode(language)}
                  onChange={(value) => setCode(value || '')}
                  theme="vs-dark"
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    lineNumbers: 'on',
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                  }}
                />
              </div>
            </div>

            {/* Submission Status */}
            {submissionStatus && (
              <div className="mt-6 bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold mb-4">Submission Status</h3>
                <div className={`p-4 rounded border ${getStatusColor(submissionStatus.status)}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Status: {submissionStatus.status.replace('_', ' ')}</span>
                    {submissionStatus.executionTime && (
                      <span className="text-sm">Execution Time: {submissionStatus.executionTime}ms</span>
                    )}
                  </div>
                  {submissionStatus.result && (
                    <div className="text-sm whitespace-pre-wrap">{submissionStatus.result}</div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}