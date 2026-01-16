import React, { useState } from "react";
import './styles.css'

export default function Chatbot() {
  const [isChatbotVisible, setChatbotVisible] = useState(false);
  const [userInput, setUserInput] = useState("");
  const [chatHistory, setChatHistory] = useState([]);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const questions = [
    "What are the admission requirements for the Computer Science program?",
    "When is the application deadline for the upcoming semester?",
    "Do you offer scholarships for international students?",
    "What facilities does the college provide?",
    "Can I get campus housing?",
    "Are there study abroad opportunities for students?",
  ];

  function handleChatbotButtonClick() {
    setChatbotVisible((prevVisible) => !prevVisible);
    setChatHistory([]);
    setCurrentQuestionIndex(0);
    setUserInput("");
  }

  function handleUserInput(e) {
    setUserInput(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (userInput.trim() !== "") {
      handleUserMessage(userInput);
    }
  }

  function handleUserMessage(message) {
    setChatHistory((prevHistory) => [...prevHistory, { message, isUser: true }]);

    // Predefined responses for specific questions
    let botResponse = "";
    const lowercaseInput = message.toLowerCase();
    if (lowercaseInput.includes("admission requirements") || lowercaseInput.includes("computer science program")) {
      botResponse =
        "To be admitted to the Computer Science program, you need to meet certain academic criteria, including a minimum GPA and specific coursework. Additionally, you may be required to submit standardized test scores and letters of recommendation. For more detailed information, visit our admissions page on the college website.";
    } else if (lowercaseInput.includes("application deadline") || lowercaseInput.includes("upcoming semester")) {
      botResponse = "The application deadline for the upcoming semester is [insert specific date]. Make sure to submit your application and all required documents by that date to be considered for admission.";
    } else if (lowercaseInput.includes("scholarship") && lowercaseInput.includes("international students")) {
      botResponse = "Yes, we offer scholarships for international students based on academic merit and other criteria. To apply for scholarships, please check the 'Financial Aid' section on our website.";
    } else if (lowercaseInput.includes("facilities")) {
      botResponse =
        "Our college provides a wide range of facilities, including state-of-the-art classrooms, libraries, computer labs, sports facilities, student organizations, and various student support services.";
    } else if (lowercaseInput.includes("campus housing")) {
      botResponse =
        "Certainly! We offer on-campus housing for students, providing different dormitory options based on preferences and availability. You can find more details about housing and the application process on our website.";
    } else if (lowercaseInput.includes("study abroad opportunities")) {
      botResponse = "Yes, we encourage students to participate in study abroad programs. These opportunities allow students to experience different cultures and enhance their academic experience. You can contact the International Programs Office for more information.";
    } else {
      // Default response for other inquiries
      botResponse = "I'm sorry, I didn't quite get that. Please ask another question related to college, and I'll do my best to help!";
    }

    setChatHistory((prevHistory) => [...prevHistory, { message: botResponse, isUser: false }]);
    setUserInput("");
  }

  function handleNextQuestions() {
    setCurrentQuestionIndex((prevIndex) => prevIndex + 2);
  }

  function handlePrevQuestions() {
    setCurrentQuestionIndex((prevIndex) => Math.max(prevIndex - 2, 0));
  }

  function handleCloseChatbot() {
    setChatbotVisible(false);
    setChatHistory([]);
    setCurrentQuestionIndex(0);
    setUserInput("");
  }

  return (
    <div>
      <div id="chatbotForm" className="fixed bottom-4 right-4">
        
        <button onClick={handleChatbotButtonClick}>
          <img src="https://cdn-icons-png.flaticon.com/512/1698/1698535.png" alt="Assistant" />
        </button>
      </div>
      <div className={`chatbot-container ${isChatbotVisible ? "visible" : ""}`}>
      <button
          className="close-button absolute bottom-4 right-4 text-white-500"
          onClick={handleCloseChatbot}
        >
        ×
      </button>
        <div className="chat-history">
          {questions.slice(currentQuestionIndex, currentQuestionIndex + 2).map((question, index) => (
            <div key={index} className="user-tab" onClick={() => handleUserMessage(question)}>
              {question}
            </div>
          ))}
          {currentQuestionIndex > 0 && (
            <button onClick={handlePrevQuestions} className="qbtn">
              Prev
            </button>
          )}
          {currentQuestionIndex < questions.length - 2 && (
            <button onClick={handleNextQuestions} className="qbtn">
              Next
            </button>
          )}
          <br></br>
          <br></br>
          <div className="bot-message">Welcome! How can I assist you today?</div>
          {chatHistory.map((chat, index) => (
            <div key={index} className={chat.isUser ? "user-message" : "bot-message"}>
              {chat.message}
            </div>
          ))}
        </div>
        <form onSubmit={handleSubmit} className="user-input-form">
          <input type="text" value={userInput} onChange={handleUserInput} />
          <button type="submit" className="user-input-btn">Send</button>
        </form>
        
      </div>
    </div>
  );
}