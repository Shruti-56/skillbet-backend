import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Clock, Play, Send, CheckCircle, XCircle, Code } from "lucide-react";
import Editor from "@monaco-editor/react";

interface CodingGameInterfaceProps {
  question: {
    title: string;
    description: string;
    examples: { input: string; output: string }[];
    testCases: { input: string; expectedOutput: string; hidden?: boolean }[];
    starterCode: Record<string, string>;
  };
  timeLeft: number;
  onSubmit: (code: string, language: string) => void;
}

export const CodingGameInterface = ({ question, timeLeft, onSubmit }: CodingGameInterfaceProps) => {
  const [selectedLanguage, setSelectedLanguage] = useState("javascript");
  const [code, setCode] = useState(question.starterCode[selectedLanguage] || "");
  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState<Array<{ passed: boolean; input: string; output: string; expected: string }>>([]);
  const [output, setOutput] = useState("");

  const languages = [
    { value: "javascript", label: "JavaScript", extension: "js" },
    { value: "python", label: "Python", extension: "py" },
    { value: "java", label: "Java", extension: "java" },
    { value: "cpp", label: "C++", extension: "cpp" },
  ];

  const handleLanguageChange = (language: string) => {
    setSelectedLanguage(language);
    setCode(question.starterCode[language] || "// Start coding here");
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    // Simulate code execution
    setTimeout(() => {
      const mockResults = question.testCases.slice(0, 2).map((testCase, index) => ({
        passed: Math.random() > 0.3, // 70% pass rate for demo
        input: testCase.input,
        output: index === 0 ? testCase.expectedOutput : "Wrong output",
        expected: testCase.expectedOutput,
      }));
      setTestResults(mockResults);
      setOutput("Code executed successfully\n2 test cases run");
      setIsRunning(false);
    }, 2000);
  };

  const handleSubmit = () => {
    onSubmit(code, selectedLanguage);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      {/* Problem Description */}
      <div className="space-y-4">
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5" />
                {question.title}
              </CardTitle>
              <Badge variant={timeLeft <= 300 ? "destructive" : "outline"} className="text-lg px-3">
                <Clock className="h-4 w-4 mr-1" />
                {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <p className="text-muted-foreground">{question.description}</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Examples:</h4>
              {question.examples.map((example, index) => (
                <div key={index} className="bg-muted/50 p-3 rounded-lg mb-2">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Input:</span>
                      <pre className="mt-1 text-xs">{example.input}</pre>
                    </div>
                    <div>
                      <span className="font-medium">Output:</span>
                      <pre className="mt-1 text-xs">{example.output}</pre>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Test Results */}
        {testResults.length > 0 && (
          <Card className="border-2 border-border">
            <CardHeader>
              <CardTitle className="text-lg">Test Results</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {testResults.map((result, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-3 p-3 rounded-lg border ${
                      result.passed
                        ? "border-success bg-success/10"
                        : "border-destructive bg-destructive/10"
                    }`}
                  >
                    {result.passed ? (
                      <CheckCircle className="h-4 w-4 text-success" />
                    ) : (
                      <XCircle className="h-4 w-4 text-destructive" />
                    )}
                    <div className="flex-1 text-sm">
                      <div>Test Case {index + 1}: {result.passed ? "Passed" : "Failed"}</div>
                      {!result.passed && (
                        <div className="text-xs text-muted-foreground mt-1">
                          Expected: {result.expected}, Got: {result.output}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Code Editor */}
      <div className="space-y-4">
        <Card className="border-2 border-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Code Editor</CardTitle>
              <Select value={selectedLanguage} onValueChange={handleLanguageChange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                      {lang.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="h-80 border rounded-b-lg overflow-hidden">
              <Editor
                height="100%"
                language={selectedLanguage}
                value={code}
                onChange={(value) => setCode(value || "")}
                theme="vs-dark"
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  padding: { top: 16 },
                  scrollBeyondLastLine: false,
                }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            onClick={handleRunCode}
            disabled={isRunning}
            variant="outline"
            className="flex-1"
          >
            <Play className="h-4 w-4 mr-2" />
            {isRunning ? "Running..." : "Run Code"}
          </Button>
          <Button
            onClick={handleSubmit}
            className="flex-1 bg-gradient-to-r from-primary to-secondary"
          >
            <Send className="h-4 w-4 mr-2" />
            Submit Solution
          </Button>
        </div>

        {/* Output Console */}
        {(output || isRunning) && (
          <Card className="border-2 border-border">
            <CardHeader>
              <CardTitle className="text-lg">Console Output</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                {isRunning ? "Running code..." : output}
              </pre>
            </CardContent>
          </Card>
        )}

        {/* Progress */}
        <div className="bg-card p-4 rounded-lg border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Time Progress</span>
            <span className="text-sm font-medium">{Math.floor((1800 - timeLeft) / 18)}%</span>
          </div>
          <Progress value={(1800 - timeLeft) / 18} className="h-2" />
        </div>
      </div>
    </div>
  );
};