import { useState } from "react";
import SignUpForm from "./components/SignUpForm";
import LoginForm from "./components/LoginForm";
import WelcomePage from "./components/WelcomePage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("signup");
  const [userEmail, setUserEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleNavigate = (page) => {
    setCurrentPage(page);
    setErrorMsg("");
  };

  const handleSuccess = (email) => {
    setUserEmail(email);
    setCurrentPage("welcome");
    setErrorMsg("");
  };

  if (currentPage === "signup") {
    return <SignUpForm onNavigate={() => handleNavigate("login")} onSuccess={handleSuccess} errorMsg={errorMsg} setErrorMsg={setErrorMsg} />;
  }

  if (currentPage === "login") {
    return <LoginForm onNavigate={() => handleNavigate("signup")} onSuccess={handleSuccess} errorMsg={errorMsg} setErrorMsg={setErrorMsg} />;
  }

  if (currentPage === "welcome") {
    return <WelcomePage email={userEmail} onLogout={() => handleNavigate("login")} />;
  }
}
