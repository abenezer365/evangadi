//---------------------Backend(PostMan) BODY Data's
//User Sign Up
const signupBackend = {
   "username" : "Abel",
   "email" : "abenezer@gmail.com",
    "password" : "12345678",
    "fname" : "Abenezer",
    "lname" : "Zewge"
}
//User Log In
const loginBackend = {
    "email" : "abenezer@gmail.com",
    "password" : "12345678"
}

// Question
const questionsBackend = {
  "title": "How does JavaScript event loop work?",
  "description": "I'm trying to understand how the event loop works in JavaScript, especially with promises and async/await. Can someone explain it with a simple example?",
  "tag": "javascript"
}
const answerBackend = {
    "answer" : "The JavaScript event loop manages asynchronous code by executing tasks from a queue after the call stack is clear, enabling non-blocking behavior in a single-threaded environment like browsers or Node.js."
}


//Frontend Data's


//Registered users
const users = {
    //Abenezer
        email: 'abenezerzewge0@gmail.com',
        password: 12345678 ,
        //Amanuel
        email: 'amanuel@gmail.com',
        password: 12345678 ,
        //Evangadi
        email: 'evangadi@gmail.com',
        password: 12345678 
    }
//Questions
const questions =[
  {
    Title: "How to handle async operations in JavaScript?",
    Description: "I'm struggling with callback hell in my Node.js application. What are the best practices for handling asynchronous operations in JavaScript? Are promises better than callbacks? Should I use async/await everywhere?",
    Tag: "JavaScript"
  },
  {
    Title: "Python vs JavaScript for backend development",
    Description: "I'm starting a new project and can't decide between Python (Django/Flask) and JavaScript (Node.js) for the backend. What are the pros and cons of each? Which has better performance and ecosystem for REST APIs?",
    Tag: ["Python", "JavaScript"]
  },
  {
    Title: "Why is my React component re-rendering too often?",
    Description: "My React component keeps re-rendering even when the props haven't changed. I'm using React.memo but it doesn't seem to help. How can I optimize performance and prevent unnecessary re-renders?",
    Tag: "React"
  },
  {
    Title: "Best database for a real-time chat application",
    Description: "I'm building a chat app that needs to handle thousands of concurrent users. Should I use Firebase, MongoDB, or PostgreSQL? What are the tradeoffs between these options for real-time functionality?",
    Tag: "Database"
  },
  {
    Title: "Understanding closures in JavaScript",
    Description: "Can someone explain JavaScript closures with practical examples? I've read definitions but still don't understand when and why I would use them in real projects. How do they help with data privacy?",
    Tag: "JavaScript"
  }
]

const answer = [
  {
    "answer": "Use async/await with try/catch for clean async code. Promises beat callbacks."
  },
  {
    "answer": "Node.js better for real-time, Python better for ML. Choose based on needs."
  },
  {
    "answer": "Check parent re-renders and use useMemo/useCallback hooks with React.memo."
  },
  {
    "answer": "Firebase for real-time, PostgreSQL for complex queries, MongoDB for flexibility."
  },
  {
    "answer": "Closures preserve variables between function calls. Useful for private data."
  }
]