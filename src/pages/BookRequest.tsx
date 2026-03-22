import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";

type FeedbackData = {
  Student_name: string;
  StudentID: string;
  Book_Title: string;
  Book_Author: string;
  Reason_for_Request: string;
};

function BookRequest() {
 
  const [Student_name, setStudent_Name] = useState<string>("");
  const [StudentID, setStudentID] = useState<string>("");
  const [Book_Title, setBook_Title] = useState<string>("");
  const [Book_Author, setBook_Author] = useState<string>("");
  const [Reason_for_Request, setReason_for_Request] = useState<string>("");
  const [submittedData, setSubmittedData] = useState<FeedbackData | null>(null);

  const handleControlledSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data: FeedbackData = {
      Student_name,
      StudentID,
      Book_Title,
      Book_Author,
      Reason_for_Request
    };
    setSubmittedData(data);
    setStudent_Name("");
    setStudentID("");
    setBook_Title("");
    setBook_Author("");
    setReason_for_Request("");
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
         
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h1 className="h3 mb-0 text-center">Library Request Form</h1>
            </div>
            
            <div className="card-body">
             
              <form onSubmit={handleControlledSubmit}>
                
                <div className="mb-3">
                  <label htmlFor="studentName" className="form-label fw-bold">
                    Student Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="studentName"
                    placeholder="Enter your full name"
                    value={Student_name}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      setStudent_Name(e.target.value)
                    }
                    required
                  />
                </div>

               
                <div className="mb-3">
                  <label htmlFor="studentID" className="form-label fw-bold">
                    Student ID
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="studentID"
                    placeholder="Enter your student ID"
                    value={StudentID}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      setStudentID(e.target.value)
                    }
                    required
                  />
                </div>

               
                <div className="mb-3">
                  <label htmlFor="bookTitle" className="form-label fw-bold">
                    Book Title
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="bookTitle"
                    placeholder="Enter book title"
                    value={Book_Title}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      setBook_Title(e.target.value)
                    }
                    required
                  />
                </div>

               
                <div className="mb-3">
                  <label htmlFor="bookAuthor" className="form-label fw-bold">
                    Book Author
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="bookAuthor"
                    placeholder="Enter author's name"
                    value={Book_Author}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      setBook_Author(e.target.value)
                    }
                    required
                  />
                </div>

                
                <div className="mb-4">
                  <label htmlFor="reason" className="form-label fw-bold">
                    Reason for Request
                  </label>
                  <textarea
                    className="form-control"
                    id="reason"
                    rows={4}
                    placeholder="Explain why you need this book..."
                    value={Reason_for_Request}
                    onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                      setReason_for_Request(e.target.value)
                    }
                    required
                  />
                </div>

                
                <div className="d-grid">
                  <button type="submit" className="btn btn-success btn-lg">
                    <i className="bi bi-send me-2"></i>
                    Submit Request
                  </button>
                </div>
              </form>
            </div>
          </div>

          
          {submittedData && (
            <div className="card mt-4 border-success">
              <div className="card-header bg-success text-white">
                <h3 className="h5 mb-0">
                  <i className="bi bi-check-circle me-2"></i>
                  Submitted Successfully
                </h3>
              </div>
              <div className="card-body">
                <ul className="list-group list-group-flush">
                  <li className="list-group-item">
                    <strong>Student Name:</strong> {submittedData.Student_name}
                  </li>
                  <li className="list-group-item">
                    <strong>Student ID:</strong> {submittedData.StudentID}
                  </li>
                  <li className="list-group-item">
                    <strong>Book Title:</strong> {submittedData.Book_Title}
                  </li>
                  <li className="list-group-item">
                    <strong>Book Author:</strong> {submittedData.Book_Author}
                  </li>
                  <li className="list-group-item">
                    <strong>Reason:</strong> {submittedData.Reason_for_Request}
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BookRequest;