
import React, { useState } from "react";

const questions = [

  

    {"question": "What is the correct file extension for Python files?", "options": [".py", ".python", ".pyt", ".pt"], "answer": ".py"},
    {"question": "How do you create a variable with the numeric value 5?", "options": ["x = 5", "x == 5", "x := 5", "x : 5"], "answer": "x = 5"},
    {"question": "Which keyword is used to define a function in Python?", "options": ["def", "function", "fun", "define"], "answer": "def"},
    {"question": "How do you insert COMMENTS in Python code?", "options": ["#", "//", "/* */", "<!-- -->"], "answer": "#"},
    {"question": "Which data type is used to store text in Python?", "options": ["str", "int", "float", "char"], "answer": "str"},
    {"question": "Which operator is used for exponentiation in Python?", "options": ["**", "^", "%", "*"], "answer": "**"},
    {"question": "How do you create a list in Python?", "options": ["[1, 2, 3]", "{1, 2, 3}", "(1, 2, 3)", "<1, 2, 3>"], "answer": "[1, 2, 3]"},
    {"question": "How do you create a tuple in Python?", "options": ["(1, 2, 3)", "[1, 2, 3]", "{1, 2, 3}", "<1, 2, 3>"], "answer": "(1, 2, 3)"},
    {"question": "What is the correct way to create a dictionary?", "options": ["{'name':'Alice', 'age':25}", "{name:Alice, age:25}", "['name':'Alice']", "(name:'Alice')"], "answer": "{'name':'Alice', 'age':25}"},
    {"question": "Which keyword is used for conditional statements in Python?", "options": ["if", "switch", "case", "cond"], "answer": "if"},
    {"question": "Which method adds an item to the end of a list?", "options": ["append()", "add()", "insert()", "extend()"], "answer": "append()"},
    {"question": "Which function returns the length of a string or list?", "options": ["len()", "length()", "size()", "count()"], "answer": "len()"},
    {"question": "What is the correct syntax to output 'Hello World'?", "options": ["print('Hello World')", "echo('Hello World')", "printf('Hello World')", "console.log('Hello World')"], "answer": "print('Hello World')"},
    {"question": "How do you start a while loop in Python?", "options": ["while condition:", "while (condition)", "while condition do", "while: condition"], "answer": "while condition:"},
    {"question": "Which statement is used to stop a loop?", "options": ["break", "stop", "exit", "end"], "answer": "break"},
    {"question": "Which keyword is used to handle exceptions?", "options": ["try", "catch", "error", "handle"], "answer": "try"},
    {"question": "Which function converts a string to an integer?", "options": ["int()", "str()", "float()", "num()"], "answer": "int()"},
    {"question": "Which function converts an integer to a string?", "options": ["str()", "int()", "string()", "text()"], "answer": "str()"},
    {"question": "What symbol is used for floor division in Python?", "options": ["//", "/", "%", "**"], "answer": "//"},
    {"question": "Which Python keyword is used to import modules?", "options": ["import", "include", "require", "using"], "answer": "import"},


    {"question": "What is a Python lambda function?", "options": ["An anonymous function", "A named function", "A class", "A module"], "answer": "An anonymous function"},
    {"question": "Which method removes an item from a list by index?", "options": ["pop()", "remove()", "delete()", "discard()"], "answer": "pop()"},
    {"question": "What does the 'pass' statement do?", "options": ["Does nothing, acts as a placeholder", "Exits a loop", "Stops execution", "Skips an iteration"], "answer": "Does nothing, acts as a placeholder"},
    {"question": "How do you check the type of a variable?", "options": ["type(variable)", "typeof(variable)", "varType(variable)", "checktype(variable)"], "answer": "type(variable)"},
    {"question": "What is the difference between list and tuple?", "options": ["List is mutable, tuple is immutable", "Tuple is mutable, list is immutable", "Both mutable", "Both immutable"], "answer": "List is mutable, tuple is immutable"},
    {"question": "Which method removes all items from a list?", "options": ["clear()", "removeAll()", "delete()", "pop()"], "answer": "clear()"},
    {"question": "Which operator checks for equality?", "options": ["==", "=", "!=", "<>"], "answer": "=="},
    {"question": "Which operator checks for identity?", "options": ["is", "==", "equals", "==="], "answer": "is"},
    {"question": "Which function returns the largest number?", "options": ["max()", "min()", "largest()", "high()"], "answer": "max()"},
    {"question": "Which function returns the smallest number?", "options": ["min()", "max()", "low()", "small()"], "answer": "min()"},
    {"question": "How do you create a set in Python?", "options": ["{1, 2, 3}", "[1, 2, 3]", "(1, 2, 3)", "<1, 2, 3>"], "answer": "{1, 2, 3}"},
    {"question": "Which method adds multiple items to a list?", "options": ["extend()", "append()", "insert()", "add()"], "answer": "extend()"},
    {"question": "Which method removes an item by value?", "options": ["remove()", "pop()", "discard()", "delete()"], "answer": "remove()"},
    {"question": "What does the 'continue' statement do?", "options": ["Skips the rest of the loop and continues", "Exits the loop", "Stops execution", "Restarts the program"], "answer": "Skips the rest of the loop and continues"},
    {"question": "Which keyword is used to create a class in Python?", "options": ["class", "def", "object", "struct"], "answer": "class"},
    {"question": "What is the purpose of __init__ method?", "options": ["Constructor to initialize objects", "Destructor", "A normal method", "Static method"], "answer": "Constructor to initialize objects"},
    {"question": "What is inheritance in Python?", "options": ["Ability of a class to use methods from another class", "Ability to create functions", "Ability to loop over items", "Ability to delete variables"], "answer": "Ability of a class to use methods from another class"},
    {"question": "What is polymorphism?", "options": ["Ability of functions or objects to take multiple forms", "Ability to create multiple classes", "Ability to iterate", "Ability to modify variables"], "answer": "Ability of functions or objects to take multiple forms"},
    {"question": "Which method is used to get all attributes of an object?", "options": ["dir()", "attr()", "properties()", "getattr()"], "answer": "dir()"},
    {"question": "What is the purpose of the 'global' keyword?", "options": ["To modify a global variable inside a function", "To create a local variable", "To delete a variable", "To import modules"], "answer": "To modify a global variable inside a function"},
    {"question": "Which function converts a list to a tuple?", "options": ["tuple()", "list()", "set()", "convert()"], "answer": "tuple()"},
    {"question": "Which function converts a tuple to a list?", "options": ["list()", "tuple()", "set()", "convert()"], "answer": "list()"},
    {"question": "What is the difference between shallow copy and deep copy?", "options": ["Shallow copy copies references, deep copy copies values", "Deep copy copies references, shallow copy copies values", "No difference", "Both copy values only"], "answer": "Shallow copy copies references, deep copy copies values"},
    {"question": "Which module provides deep copy functionality?", "options": ["copy", "deepcopy", "shallow", "os"], "answer": "copy"},
    {"question": "Which module is used for regular expressions?", "options": ["re", "regex", "string", "math"], "answer": "re"},
    {"question": "Which exception is raised when dividing by zero?", "options": ["ZeroDivisionError", "ValueError", "TypeError", "ArithmeticError"], "answer": "ZeroDivisionError"},
    {"question": "Which exception is raised when a key is not found in a dictionary?", "options": ["KeyError", "ValueError", "TypeError", "IndexError"], "answer": "KeyError"},
    {"question": "Which exception is raised when an index is out of range in a list?", "options": ["IndexError", "ValueError", "KeyError", "TypeError"], "answer": "IndexError"},
    {"question": "What is the difference between 'is' and '=='?", "options": ["'is' checks identity, '==' checks value", "'==' checks identity, 'is' checks value", "Both same", "None"], "answer": "'is' checks identity, '==' checks value"},
    {"question": "What is the difference between Python 2 and Python 3 print statement?", "options": ["Python 2 uses print without parentheses, Python 3 uses print() function", "Both same", "Python 3 uses print without parentheses", "None"], "answer": "Python 2 uses print without parentheses, Python 3 uses print() function"},
    {"question": "Which function is used to read input from the user?", "options": ["input()", "read()", "get()", "scan()"], "answer": "input()"},
    {"question": "Which function is used to convert a string to float?", "options": ["float()", "int()", "str()", "decimal()"], "answer": "float()"},
    {"question": "Which function is used to convert a float to int?", "options": ["int()", "float()", "round()", "floor()"], "answer": "int()"},
    {"question": "Which function rounds a float to nearest integer?", "options": ["round()", "floor()", "ceil()", "int()"], "answer": "round()"},
    {"question": "Which function returns absolute value?", "options": ["abs()", "fabs()", "absolute()", "val()"], "answer": "abs()"},
    {"question": "Which keyword is used to create an iterator?", "options": ["iter", "next", "generator", "loop"], "answer": "iter"},
    {"question": "Which function returns the next item from an iterator?", "options": ["next()", "iter()", "get()", "item()"], "answer": "next()"},
    {"question": "Which keyword is used to create a generator?", "options": ["yield", "return", "generate", "next"], "answer": "yield"},

   
    {"question": "Which module is used to work with JSON in Python?", "options": ["json", "pickle", "os", "sys"], "answer": "json"},
    {"question": "Which method converts Python object to JSON string?", "options": ["dumps()", "loads()", "dump()", "load()"], "answer": "dumps()"},
    {"question": "Which method converts JSON string to Python object?", "options": ["loads()", "dumps()", "load()", "dump()"], "answer": "loads()"},
    {"question": "What is pickling in Python?", "options": ["Serializing objects", "Deserializing objects", "Copying objects", "Deleting objects"], "answer": "Serializing objects"},
    {"question": "What is unpickling in Python?", "options": ["Deserializing objects", "Serializing objects", "Copying objects", "Deleting objects"], "answer": "Deserializing objects"},
    {"question": "Which module provides date and time functions?", "options": ["datetime", "time", "calendar", "date"], "answer": "datetime"},
    {"question": "Which module provides math functions?", "options": ["math", "cmath", "random", "os"], "answer": "math"},
    {"question": "Which function generates a random integer?", "options": ["randint()", "random()", "rand()", "uniform()"], "answer": "randint()"},
    {"question": "Which module provides threading support?", "options": ["threading", "multiprocessing", "os", "sys"], "answer": "threading"},
    {"question": "Which module provides process-based parallelism?", "options": ["multiprocessing", "threading", "os", "sys"], "answer": "multiprocessing"},
    {"question": "Which module provides system-specific parameters and functions?", "options": ["sys", "os", "platform", "io"], "answer": "sys"},
    {"question": "Which module provides operating system interfaces?", "options": ["os", "sys", "platform", "subprocess"], "answer": "os"},
    {"question": "Which module is used to run shell commands?", "options": ["subprocess", "os", "sys", "commands"], "answer": "subprocess"},
    {"question": "Which module provides functional programming tools like map, filter, reduce?", "options": ["functools", "itertools", "operator", "os"], "answer": "functools"},
    {"question": "Which module provides high-performance arrays?", "options": ["array", "list", "tuple", "numpy"], "answer": "array"},
    {"question": "Which module is used for scientific computing?", "options": ["numpy", "math", "random", "statistics"], "answer": "numpy"},
    {"question": "Which module provides statistical functions?", "options": ["statistics", "math", "numpy", "random"], "answer": "statistics"},
    {"question": "Which module is used to parse command line arguments?", "options": ["argparse", "sys", "optparse", "commands"], "answer": "argparse"},
    {"question": "Which module provides logging functionality?", "options": ["logging", "log", "trace", "debug"], "answer": "logging"}


];

function App() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[current].answer) {
      setScore(score + 1);
    }
    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      setFinished(true);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.overlay}></div>
      <div style={styles.quizBox}>
        <h1 style={styles.title}>🎯 Master Quiz</h1>

        {finished ? (
          <div style={{ textAlign: "center" }}>
            <h2 style={styles.score}>✅ Your Score: {score}/{questions.length}</h2>
            <button 
              style={styles.button} 
              onClick={() => {
                setScore(0);
                setCurrent(0);
                setFinished(false);
              }}
            >
              🔄 Restart Quiz
            </button>
          </div>
        ) : (
          <div>
            <div style={styles.questionCounter}>Question {current + 1} of {questions.length}</div>
            <h2 style={styles.question}>{questions[current].question}</h2>
            <div>
              {questions[current].options.map((option, i) => (
                <button
                  key={i}
                  style={styles.option}
                  onClick={() => handleAnswer(option)}
                  onMouseOver={(e) => e.currentTarget.style = { ...styles.option, ...styles.optionHover }}
                  onMouseOut={(e) => e.currentTarget.style = styles.option}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
container: {
    minHeight: "100vh",
    minWidth: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Segoe UI, Arial, sans-serif",
    backgroundImage: "url('src/assets/02d7eb1b-4223-4e13-a6f9-a6ec7eb9ac0f.jpg'), linear-gradient(135deg, #1f1c2c, #928dab)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",

    color: "#fff",
    position: "relative",
    overflow: "hidden",
 
 
    
  },
  overlay: {
    position: "absolute",
    top: 0, left: 0, right: 0, bottom: 0,
    background: "radial-gradient(circle at top left, rgba(255,255,255,0.1), transparent 50%)",
    zIndex: 0,
  },
  quizBox: {
    position: "relative",
    zIndex: 1,
    padding: "40px",
    borderRadius: "25px",
    width: "100%",
    maxWidth: "800px",
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(px)",
    WebkitBackdropFilter: "blur(15px)",
    boxShadow: "0 15px 35px rgba(0,0,0,0.3)",
    textAlign: "center",
    animation: "fadeIn 0.8s ease-in-out",
    margin: "0 20px",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "20px",
    background: "linear-gradient(90deg, #6a11cb, #921281ff)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  question: {
    fontSize: "1.2rem",
    marginBottom: "20px",
    color: "#fff",
    fontWeight: "600",
  },
  option: {
    display: "block",
    margin: "12px auto",
    padding: "14px 20px",
    cursor: "pointer",
    borderRadius: "12px",
    border: "none",
    fontWeight: "600",
    background: "rgba(255,255,255,0.15)",
    color: "#000000ff",
    width: "100%",
    maxWidth: "360px",
    transition: "all 0.25s ease",
    boxShadow: "0 5px 12px rgba(0,0,0,0.2)",
  },
  optionHover: {
    background: "linear-gradient(45deg, #6a11cb, #2575fc)",
    color: "#fff",
    transform: "scale(1.05)",
  },
  button: {
    marginTop: "25px",
    padding: "14px 30px",
    cursor: "pointer",
    borderRadius: "15px",
    border: "none",
    background: "linear-gradient(45deg, #ff512f, #dd2476)",
    color: "white",
    fontWeight: "bold",
    fontSize: "1rem",
    boxShadow: "0px 8px 20px rgba(231, 210, 210, 0.97)",
    transition: "0.3s ease",
  },
  questionCounter: {
    fontSize: "1rem",
    color: "#00ffcc",
    marginBottom: "15px",
    fontWeight: "500",
  },
  score: {
    color: "#00ffcc",
    marginBottom: "20px",
  }
};

export default App;
