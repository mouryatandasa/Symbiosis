"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, ChevronLeft, ChevronRight, Flag, AlertCircle, Sparkles } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { Progress } from "@/src/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/src/components/ui/radio-group";
import Link from "next/link";

const questionsMap: Record<string, { id: number; question: string; options: string[]; correct: number; }[]> = {
  "1": [
    // Senior Frontend Developer
    { id: 1, question: "What is the output of typeof null in JavaScript?", options: ["'null'", "'undefined'", "'object'", "'boolean'"], correct: 2 },
    { id: 2, question: "Which hook is used for side effects in React?", options: ["useState", "useEffect", "useMemo", "useCallback"], correct: 1 },
    { id: 3, question: "What does the 'key' prop help React with?", options: ["Styling", "State management", "Reconciliation", "Routing"], correct: 2 },
    { id: 4, question: "Which TypeScript utility type makes all properties optional?", options: ["Required<T>", "Partial<T>", "Readonly<T>", "Pick<T, K>"], correct: 1 },
    { id: 5, question: "What is closure in JavaScript?", options: ["A function that returns another function", "A function with access to its outer scope variables", "A self-invoking function", "An arrow function"], correct: 1 },
  ],
  "2": [
    // Full Stack Engineer
    { id: 1, question: "Which HTTP method is typically used to update an existing resource completely?", options: ["GET", "POST", "PUT", "DELETE"], correct: 2 },
    { id: 2, question: "What is the primary purpose of an index in a database?", options: ["To encrypt data", "To speed up data retrieval", "To save storage space", "To ensure data validation"], correct: 1 },
    { id: 3, question: "Which Node.js module is used to handle file paths?", options: ["fs", "path", "http", "os"], correct: 1 },
    { id: 4, question: "What is the difference between SQL and NoSQL?", options: ["SQL is relation-based, NoSQL is document/key-value based", "SQL is faster for all tasks", "NoSQL doesn't support databases", "SQL only works on Windows"], correct: 0 },
    { id: 5, question: "What is Docker used for?", options: ["Web browser rendering", "Code minification", "Containerization and isolation of applications", "Database migration"], correct: 2 },
  ],
  "3": [
    // React Developer
    { id: 1, question: "In React, what represents mutable state that can change over time?", options: ["Props", "State", "Context", "Redux"], correct: 1 },
    { id: 2, question: "What is JSX?", options: ["A CSS framework", "A JavaScript syntax extension looking like HTML", "A state manager", "A security standard"], correct: 1 },
    { id: 3, question: "How do you pass data down from parent to child components in React?", options: ["Using state", "Using props", "Using hooks", "Using imports"], correct: 1 },
    { id: 4, question: "Which React hook is used to access the DOM node directly?", options: ["useState", "useEffect", "useRef", "useMemo"], correct: 2 },
    { id: 5, question: "What is Virtual DOM?", options: ["A real browser DOM copy", "An in-memory lightweight representation of the real DOM", "A design template tool", "A cloud server browser"], correct: 1 },
  ],
  "4": [
    // Frontend Engineer
    { id: 1, question: "Which command initializes a new Git repository?", options: ["git start", "git init", "git clone", "git commit"], correct: 1 },
    { id: 2, question: "What is CI/CD?", options: ["Compiler Integration/Code Delivery", "Continuous Integration/Continuous Deployment", "Client Interface/Container Distribution", "Cloud Instance/Cluster Definition"], correct: 1 },
    { id: 3, question: "What does semantic HTML mean?", options: ["Using div for everything", "Using tags that convey meaning (e.g. article, header, section)", "Writing comments in HTML code", "Using CSS styling natively"], correct: 1 },
    { id: 4, question: "Which CSS display value enables Flexbox layout?", options: ["block", "inline-block", "flex", "grid"], correct: 2 },
    { id: 5, question: "How do you improve web app load times?", options: ["Using larger images", "Minifying code and optimizing assets", "Adding more scripts", "Avoiding caching"], correct: 1 },
  ],
  "5": [
    // Software Engineer II
    { id: 1, question: "Which keyword is used to define a function in Python?", options: ["func", "def", "function", "lambda"], correct: 1 },
    { id: 2, question: "What is Kubernetes primarily used for?", options: ["Writing Python scripts", "Compiling React applications", "Container orchestration and management", "Database replication"], correct: 2 },
    { id: 3, question: "In Python, which data structure is mutable?", options: ["Tuple", "String", "List", "Integer"], correct: 2 },
    { id: 4, question: "What is a microservices architecture?", options: ["Running all code on a single device", "Splitting an app into small, independent services communicating via APIs", "Using small database files", "Writing minified JS code"], correct: 1 },
    { id: 5, question: "Which standard Python library is used to perform regular expressions?", options: ["re", "regex", "sys", "math"], correct: 0 },
  ],
  "6": [
    // UI Developer
    { id: 1, question: "Which CSS property controls the spacing inside elements (inner spacing)?", options: ["margin", "padding", "border", "gap"], correct: 1 },
    { id: 2, question: "In Tailwind CSS, which class applies absolute positioning?", options: ["position-absolute", "absolute", "pos-abs", "relative"], correct: 1 },
    { id: 3, question: "What is web accessibility (a11y) concerned with?", options: ["Making websites load faster", "Ensuring websites are usable by people with disabilities", "Improving search engine SEO rankings", "Protecting against security attacks"], correct: 1 },
    { id: 4, question: "Which design tool is industry-standard for UI/UX mocks?", options: ["Photoshop", "Illustrator", "Figma", "Excel"], correct: 2 },
    { id: 5, question: "Which CSS transition value makes the animation speed constant throughout?", options: ["ease-in", "ease-out", "linear", "ease-in-out"], correct: 2 },
  ],
};

const jobTitles: Record<string, string> = {
  "1": "Senior Frontend Developer",
  "2": "Full Stack Engineer",
  "3": "React Developer",
  "4": "Frontend Engineer",
  "5": "Software Engineer II",
  "6": "UI Developer",
};

export default function AssessmentTakingPage({ params }: { params: { id: string } }) {
  const questions = questionsMap[params.id] || questionsMap["1"];
  const title = jobTitles[params.id] || "Skills Assessment";

  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [flagged, setFlagged] = useState<Set<number>>(new Set());

  const progress = ((Object.keys(answers).length) / questions.length) * 100;
  const question = questions[currentQ];

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [currentQ]: parseInt(value) });
  };

  const handleSubmit = () => {
    setSubmitted(true);

    const score = questions.reduce((acc, q, i) => (answers[i] === q.correct ? acc + 1 : acc), 0);
    const percentage = Math.round((score / questions.length) * 100);

    // Determine good at, backward in, and what to improve based on role / performance
    let goodAt = "General Web Principles";
    let backwardIn = "Core Syntax Edge Cases";
    let toImprove = "Practice writing code snippets and reviewing reconciliation.";

    if (params.id === "1") {
      goodAt = "React hooks, CSS basics";
      backwardIn = "TypeScript utility types, Closures";
      toImprove = "Review Partial/Pick types in TS, and closure lexical scopes.";
    } else if (params.id === "2") {
      goodAt = "Docker, HTTP specifications";
      backwardIn = "Database Index optimizations, path paths";
      toImprove = "Read more on SQL index mechanisms and Node paths module.";
    } else if (params.id === "3") {
      goodAt = "Props passing, JSX rendering";
      backwardIn = "useRef DOM mapping, Virtual DOM reconciliation";
      toImprove = "Focus on React reconciliation diffing algorithm.";
    } else if (params.id === "4") {
      goodAt = "Git initialization, semantic layout";
      backwardIn = "AWS services setup, CI/CD pipeline triggers";
      toImprove = "Study automated builds configurations and AWS console basics.";
    } else if (params.id === "5") {
      goodAt = "Python syntax, server APIs definition";
      backwardIn = "Kubernetes routing, microservices communication patterns";
      toImprove = "Focus on K8s cluster configurations and service registries.";
    } else if (params.id === "6") {
      goodAt = "WCAG standards, design prototypes";
      backwardIn = "CSS animations keyframes, flex alignment";
      toImprove = "Practice cubic-bezier transitions and CSS grid areas.";
    }

    const testDetails = {
      title,
      score: percentage,
      correct: score,
      incorrect: questions.length - score,
      totalQuestions: questions.length,
      timeTaken: "12 min 15 sec",
      goodAt,
      backwardIn,
      toImprove,
    };

    // Save test results for the results page
    localStorage.setItem(`test_results_${params.id}`, JSON.stringify(testDetails));

    // Save notification
    const testNotification = {
      id: Date.now(),
      type: "rank",
      title: `Mock Test Completed: ${title}`,
      description: `Completed with ${percentage}% score. Strong at: ${goodAt}. Weak areas: ${backwardIn}. Recommended: ${toImprove}`,
      time: "Just now",
      read: false,
    };
    
    localStorage.setItem("latest_test_notification", JSON.stringify(testNotification));
  };

  const toggleFlag = () => {
    const next = new Set(flagged);
    if (next.has(currentQ)) next.delete(currentQ);
    else next.add(currentQ);
    setFlagged(next);
  };

  if (submitted) {
    const score = questions.reduce((acc, q, i) => (answers[i] === q.correct ? acc + 1 : acc), 0);
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="min-h-screen w-full bg-gradient-to-b from-white to-gray-50 dark:from-[#0f1a1a] dark:to-[#0a1414] px-6 py-6 flex items-center justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
          <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm max-w-md w-full text-center">
            <CardContent className="p-8">
              <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-green-600 dark:text-green-400">{percentage}%</span>
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Assessment Complete!</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                You scored {score} out of {questions.length} questions correctly for {title}.
              </p>
              <Progress value={percentage} className="h-2 bg-gray-200 dark:bg-gray-800 mt-4 mb-6" />
              <div className="flex gap-3 justify-center">
                <Link href={`/u/assessments/${params.id}/results`}>
                  <Button className="rounded-xl">View Detailed Results</Button>
                </Link>
                <Link href="/u/jobs">
                  <Button variant="outline" className="rounded-xl bg-green-600 text-white hover:bg-green-700">Back to Jobs</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-gray-50 dark:from-[#0f1a1a] dark:to-[#0a1414] px-6 py-6 transition-colors">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Link href="/u/jobs" className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400">
          <ChevronLeft className="w-4 h-4" /> Cancel Application
        </Link>
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Clock className="w-4 h-4 text-green-600 dark:text-green-400" />
          <span>30:00 remaining</span>
        </div>
      </div>

      <div className="mb-4">
        <Badge className="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300 border-0 flex items-center gap-1.5 w-fit rounded-full text-xs font-semibold py-1 px-3">
          <Sparkles className="w-3.5 h-3.5" /> Mock Skill Test: {title}
        </Badge>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600 dark:text-gray-400">Question {currentQ + 1} of {questions.length}</span>
          <span className="text-sm text-gray-600 dark:text-gray-400">{Object.keys(answers).length} answered</span>
        </div>
        <Progress value={progress} className="h-2 bg-gray-200 dark:bg-gray-800" />
      </div>

      {/* Question Navigation */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {questions.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentQ(i)}
            className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${
              i === currentQ
                ? "bg-green-600 text-white"
                : answers[i] !== undefined
                ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
            } ${flagged.has(i) ? "ring-2 ring-amber-400" : ""}`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Question Card */}
      <motion.div key={currentQ} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
        <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100 flex-1">{question.question}</h2>
              <Button
                variant="ghost"
                size="icon"
                className={`rounded-full ml-2 ${flagged.has(currentQ) ? "text-amber-500" : "text-gray-400"}`}
                onClick={toggleFlag}
                title="Flag for review"
              >
                <Flag className="w-4 h-4" />
              </Button>
            </div>

            <RadioGroup
              value={answers[currentQ]?.toString()}
              onValueChange={handleAnswer}
              className="space-y-3"
            >
              {question.options.map((option, i) => (
                <label
                  key={i}
                  className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                    answers[currentQ] === i
                      ? "border-green-300 bg-green-50 dark:border-green-700 dark:bg-green-950/20"
                      : "border-gray-200 dark:border-gray-700 hover:border-green-200 dark:hover:border-green-800"
                  }`}
                >
                  <RadioGroupItem value={i.toString()} className="text-green-600" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{option}</span>
                </label>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>
      </motion.div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-6">
        <Button
          variant="outline"
          onClick={() => setCurrentQ(Math.max(0, currentQ - 1))}
          disabled={currentQ === 0}
          className="gap-2 rounded-xl"
        >
          <ChevronLeft className="w-4 h-4" /> Previous
        </Button>

        {currentQ === questions.length - 1 ? (
          <Button onClick={handleSubmit} className="gap-2 rounded-xl bg-green-600 hover:bg-green-700 text-white">
            Submit Assessment
          </Button>
        ) : (
          <Button
            onClick={() => setCurrentQ(Math.min(questions.length - 1, currentQ + 1))}
            className="gap-2 rounded-xl"
          >
            Next <ChevronRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

// Simple inline Badge component if it wasn't exported in original index
function Badge({ className, children }: { className?: string, children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${className}`}>
      {children}
    </span>
  );
}
