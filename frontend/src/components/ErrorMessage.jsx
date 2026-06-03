function ErrorMessage({ message }) {
  if (!message) {
    return null;
  }

  return <p className="status-message error-message">{message}</p>;
}

export default ErrorMessage;
