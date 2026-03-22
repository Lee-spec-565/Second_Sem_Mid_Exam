import { useRef, useState } from "react";
import type { FormEvent } from "react";

interface FeedbackData {
  Name: string;
  Email: string; 
  Message: string;
}

function FeedbackForm() {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  

  const [submittedData, setSubmittedData] = useState<FeedbackData | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      nameRef.current &&
      emailRef.current &&
      messageRef.current
    ) {
      const data: FeedbackData = {
        Name: nameRef.current.value,
        Email: emailRef.current.value,
        Message: messageRef.current.value
      };
      setSubmittedData(data);
      console.log("Feedback Data:", data);
      e.currentTarget.reset();
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          {/* Feedback Form Card */}
          <div className="card border-0 shadow-lg">
            <div className="card-header bg-primary text-white py-4">
              <h1 className="h4 mb-0 text-center"> Feedback Form </h1>
              
            </div>
            
            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                {/* Name */}
                <div className="mb-3">
                  <label htmlFor="name" className="form-label text-uppercase small text-muted fw-bold">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    id="name"
                    ref={nameRef}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label htmlFor="email" className="form-label text-uppercase small text-muted fw-bold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    ref={emailRef}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                {/* Message */}
                <div className="mb-4">
                  <label htmlFor="message" className="form-label text-uppercase small text-muted fw-bold">
                    Your Feedback
                  </label>
                  <textarea
                    className="form-control bg-light"
                    id="message"
                    ref={messageRef}
                    rows={4}
                    placeholder="Tell us about your experience..."
                    required
                  />
                </div>

                {/* Submit Button */}
                <div className="d-grid">
                  <button type="submit" className="btn btn-primary btn-lg">
                    Submit Feedback
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Success Message */}
          {submittedData && (
            <div className="alert alert-success mt-4 border-0 shadow-sm">
              <h4 className="alert-heading h6">Thank You!</h4>
              <hr />
              <p className="mb-1"><strong>Name:</strong> {submittedData.Name}</p>
              <p className="mb-1"><strong>Email:</strong> {submittedData.Email}</p>
              <p className="mb-0"><strong>Message:</strong> {submittedData.Message}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FeedbackForm;